import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import {
  DATA_CHANGED_EVENT,
  STORAGE_KEYS,
  addMistake,
  clearMockSession,
  createBackup,
  dataBytes,
  isBackupData,
  loadMistakes,
  loadMockSession,
  loadProgress,
  loadSettings,
  markLessonComplete,
  recordAttempt,
  recordMockAttempt,
  removeMistake,
  resetAllData,
  restoreBackup,
  reviewMistake,
  saveMockSession,
  saveSettings,
} from '../storage';
import type { MockSession } from '../types';

const store = new Map<string, string>();
const events: Array<{ type: string; detail?: unknown }> = [];

beforeEach(() => {
  store.clear();
  events.length = 0;
  const localStorage = {
    get length() {
      return store.size;
    },
    key: (index: number) => [...store.keys()][index] ?? null,
    getItem: (key: string) => store.get(key) ?? null,
    setItem: (key: string, value: string) => {
      store.set(key, String(value));
    },
    removeItem: (key: string) => {
      store.delete(key);
    },
    clear: () => {
      store.clear();
    },
  };
  vi.stubGlobal('window', {
    localStorage,
    dispatchEvent: (event: Event) => {
      events.push({
        type: event.type,
        detail: (event as CustomEvent<{ key?: string } | undefined>).detail,
      });
      return true;
    },
  });
  vi.stubGlobal(
    'CustomEvent',
    class {
      type: string;
      detail: unknown;
      constructor(type: string, init?: { detail?: unknown }) {
        this.type = type;
        this.detail = init?.detail;
      }
    },
  );
});

afterEach(() => {
  vi.unstubAllGlobals();
});

describe('storage keys and events', () => {
  it('所有键使用 zkhx: 前缀，数据变更事件为 zkhx:data-changed', () => {
    expect(DATA_CHANGED_EVENT).toBe('zkhx:data-changed');
    expect(Object.keys(STORAGE_KEYS)).toEqual([
      'settings',
      'progress',
      'mistakes',
      'mockSession',
    ]);
    expect(Object.values(STORAGE_KEYS).every((key) => key.startsWith('zkhx:'))).toBe(true);
  });
});

describe('settings persistence', () => {
  const now = new Date(2026, 11, 30, 9, 0);

  it('保存设置、写入 localStorage 并派发数据变更事件', () => {
    const saved = saveSettings({ scoreSystem: 120, goal: 'full', region: '江苏' }, now);
    expect(saved.scoreSystem).toBe(120);
    expect(saved.updatedAt).toBe(now.toISOString());
    expect(store.get(STORAGE_KEYS.settings)).toContain('"scoreSystem":120');
    expect(events.at(-1)).toEqual({
      type: DATA_CHANGED_EVENT,
      detail: { key: STORAGE_KEYS.settings },
    });
    const loaded = loadSettings();
    expect(loaded.goal).toBe('full');
    expect(loaded.region).toBe('江苏');
  });

  it('损坏或越界的设置字段回退到默认值', () => {
    store.set(
      STORAGE_KEYS.settings,
      JSON.stringify({ scoreSystem: 77, goal: 'nope', region: 5 }),
    );
    const sanitized = loadSettings();
    expect(sanitized.scoreSystem).toBe(100);
    expect(sanitized.goal).toBe('steady');
    expect(sanitized.region).toBe('');
    store.set(STORAGE_KEYS.settings, '{broken');
    expect(loadSettings().scoreSystem).toBe(100);
  });
});

describe('progress persistence', () => {
  const now = new Date(2026, 11, 30, 9, 0);

  it('记录作答次数、每日正确率与学习活动', () => {
    recordAttempt('mt-c01', true, now);
    recordAttempt('mt-c01', false, now);
    const progress = recordAttempt('ar-c01', true, now);
    expect(progress.attempts['mt-c01']).toMatchObject({
      attempts: 2,
      correct: 1,
      lastCorrect: false,
    });
    expect(progress.attempts['ar-c01']).toMatchObject({ attempts: 1, correct: 1 });
    expect(progress.daily?.['2026-12-30']).toEqual({ correct: 2, total: 3 });
    expect(progress.activity['2026-12-30']).toBe(3);
    const loaded = loadProgress();
    expect(loaded.attempts['mt-c01']?.attempts).toBe(2);
    expect(loaded.daily?.['2026-12-30']?.correct).toBe(2);
  });

  it('完成微课记录完成时间，最近模考最多保留 20 条', () => {
    const marked = markLessonComplete('matter-change', now);
    expect(marked.lessons['matter-change']?.completedAt).toBe(now.toISOString());
    expect(loadProgress().lessons['matter-change']?.completedAt).toBe(now.toISOString());

    for (let index = 0; index < 22; index += 1) {
      recordMockAttempt({
        paperId: `paper-${index}`,
        paperTitle: '模拟卷',
        startedAt: now.toISOString(),
        completedAt: now.toISOString(),
        durationSeconds: 600,
        score: 80,
        maxScore: 100,
        percent: 80,
        byModule: [],
        wrongIds: [],
      });
    }
    const progress = loadProgress();
    expect(progress.mockAttempts).toHaveLength(20);
    expect(progress.mockAttempts[0].paperId).toBe('paper-21');
  });

  it('损坏的本地数据安全回退为空进度', () => {
    store.set(STORAGE_KEYS.progress, '{broken');
    expect(loadProgress().attempts).toEqual({});
    store.set(
      STORAGE_KEYS.progress,
      JSON.stringify({ version: 1, attempts: null, daily: 'oops' }),
    );
    const sanitized = loadProgress();
    expect(sanitized.attempts).toEqual({});
    expect(sanitized.daily).toEqual({});
    expect(sanitized.mockAttempts).toEqual([]);
  });
});

describe('mistakes persistence', () => {
  const now = new Date(2026, 11, 30, 9, 0);

  it('新增错题、复习推进阶段并可按间隔安排下次复习', () => {
    addMistake('mt-f01', 'matter', 'concept', now);
    let state = loadMistakes();
    expect(state.items['mt-f01']).toMatchObject({
      moduleId: 'matter',
      errorType: 'concept',
      stage: 0,
      nextReviewAt: '2026-12-31',
      reviewCount: 0,
    });

    state = reviewMistake('mt-f01', 'good', new Date(2026, 11, 31, 10, 0));
    expect(state.items['mt-f01']).toMatchObject({
      stage: 1,
      reviewCount: 1,
      nextReviewAt: '2027-01-03',
    });

    state = reviewMistake('mt-f01', 'again', new Date(2027, 0, 3, 10, 0));
    expect(state.items['mt-f01']).toMatchObject({
      stage: 0,
      lapses: 1,
      nextReviewAt: '2027-01-04',
    });

    state = removeMistake('mt-f01');
    expect(state.items).toEqual({});
    expect(loadMistakes().items).toEqual({});
  });

  it('同一题再次加入错题本会累计遗忘次数并保留首次时间', () => {
    addMistake('mt-f01', 'matter', 'concept', now);
    const again = addMistake('mt-f01', 'matter', 'calculation', new Date(2026, 11, 31, 8, 0));
    expect(again.items['mt-f01']?.lapses).toBe(1);
    expect(again.items['mt-f01']?.errorType).toBe('calculation');
    expect(again.items['mt-f01']?.createdAt).toBe(now.toISOString());
  });

  it('复习不存在的错题不会写入数据', () => {
    const state = reviewMistake('missing', 'good', now);
    expect(state.items).toEqual({});
    expect(store.has(STORAGE_KEYS.mistakes)).toBe(false);
  });
});

describe('mock session', () => {
  const now = new Date(2026, 11, 30, 9, 0);
  const session: MockSession = {
    version: 1,
    paperId: 'universal-100-01',
    startedAt: now.toISOString(),
    endsAt: new Date(now.getTime() + 90 * 60 * 1000).toISOString(),
    answers: { 'pk-01': { choiceIndex: 1 } },
    selfScores: {},
    submitted: false,
  };

  it('保存、读取与清除模考会话', () => {
    expect(loadMockSession()).toBeNull();
    expect(saveMockSession(session)).toBe(true);
    expect(loadMockSession()).toEqual(session);
    clearMockSession();
    expect(loadMockSession()).toBeNull();
    expect(store.has(STORAGE_KEYS.mockSession)).toBe(false);
  });

  it('版本不符的会话被忽略', () => {
    store.set(STORAGE_KEYS.mockSession, JSON.stringify({ ...session, version: 2 }));
    expect(loadMockSession()).toBeNull();
  });
});

describe('backup, restore and reset', () => {
  const now = new Date(2026, 11, 30, 9, 0);
  const session: MockSession = {
    version: 1,
    paperId: 'intensive-100-02',
    startedAt: now.toISOString(),
    endsAt: new Date(now.getTime() + 90 * 60 * 1000).toISOString(),
    answers: {},
    selfScores: {},
    submitted: true,
    submittedAt: now.toISOString(),
  };

  function seed() {
    saveSettings({ scoreSystem: 80, goal: 'foundation', region: '浙江' }, now);
    recordAttempt('mt-c01', true, now);
    addMistake('mt-c01', 'matter', 'concept', now);
    saveMockSession(session);
  }

  it('备份格式标识正确，并能校验合法备份', () => {
    seed();
    const backup = createBackup(now);
    expect(backup.format).toBe('zhongkao-chemistry-baodian-backup');
    expect(backup.version).toBe(1);
    expect(backup.exportedAt).toBe(now.toISOString());
    expect(isBackupData(backup)).toBe(true);
    expect(isBackupData({ ...backup, format: 'other-app-backup' })).toBe(false);
    expect(isBackupData({ ...backup, version: 2 })).toBe(false);
    expect(isBackupData(null)).toBe(false);
    expect(isBackupData('backup')).toBe(false);
  });

  it('重置只清理 zkhx: 数据，恢复备份能完整还原四类数据', () => {
    seed();
    const backup = createBackup(now);

    resetAllData();
    expect(store.size).toBe(0);
    expect(loadSettings().scoreSystem).toBe(100);
    expect(loadProgress().attempts).toEqual({});
    expect(loadMistakes().items).toEqual({});
    expect(loadMockSession()).toBeNull();

    store.set('other-app:key', 'keep');
    const result = restoreBackup(backup);
    expect(result).toEqual({ settings: true, progress: true, mistakes: true, mockSession: true });
    expect(store.get('other-app:key')).toBe('keep');
    expect(loadSettings().scoreSystem).toBe(80);
    expect(loadSettings().region).toBe('浙江');
    expect(loadProgress().attempts['mt-c01']?.correct).toBe(1);
    expect(loadMistakes().items['mt-c01']?.moduleId).toBe('matter');
    expect(loadMockSession()?.paperId).toBe('intensive-100-02');
  });

  it('备份中模考会话为空时恢复会清除本地会话', () => {
    seed();
    const backup = { ...createBackup(now), mockSession: null };
    const result = restoreBackup(backup);
    expect(result.mockSession).toBe(true);
    expect(loadMockSession()).toBeNull();
  });

  it('数据占用字节数大于 0，清空后归零', () => {
    expect(dataBytes()).toBe(0);
    seed();
    expect(dataBytes()).toBeGreaterThan(0);
    resetAllData();
    expect(dataBytes()).toBe(0);
  });
});
