/**
 * 主模块测试
 */
import { GitTrace } from '../index';
import { GitOperations } from '../modules/gitOperations';
import { ResolutionAnalyzer } from '../modules/resolutionAnalyzer';
import { TraceabilityAdjuster } from '../modules/traceabilityAdjuster';
import { ConflictType, ResolutionType } from '../types';

// 模拟依赖模块
jest.mock('../modules/gitOperations');
jest.mock('../modules/resolutionAnalyzer');
jest.mock('../modules/traceabilityAdjuster');

const MockedGitOperations = GitOperations as jest.MockedClass<typeof GitOperations>;
const MockedResolutionAnalyzer = ResolutionAnalyzer as jest.MockedClass<typeof ResolutionAnalyzer>;
const MockedTraceabilityAdjuster = TraceabilityAdjuster as jest.MockedClass<typeof TraceabilityAdjuster>;

describe('GitTrace', () => {
  let gitlet: GitTrace;
  let mockGitOps: jest.Mocked<GitOperations>;
  let mockAnalyzer: jest.Mocked<ResolutionAnalyzer>;
  let mockAdjuster: jest.Mocked<TraceabilityAdjuster>;

  beforeEach(() => {
    // 重置所有模拟
    jest.clearAllMocks();

    // 创建模拟实例
    mockGitOps = {
      init: jest.fn().mockResolvedValue(true),
      isGitRepo: jest.fn().mockResolvedValue(true),
      getCommitInfo: jest.fn().mockResolvedValue({
        hash: 'test-hash',
        author: 'Test Author',
        date: new Date(),
        message: 'Test commit'
      }),
      simulateMerge: jest.fn()
    } as any;

    mockAnalyzer = {
      analyzeUserResolutions: jest.fn()
    } as any;

    mockAdjuster = {
      adjustTraceability: jest.fn()
    } as any;

    // 模拟构造函数返回值
    MockedGitOperations.mockImplementation(() => mockGitOps);
    MockedResolutionAnalyzer.mockImplementation(() => mockAnalyzer);
    MockedTraceabilityAdjuster.mockImplementation(() => mockAdjuster);

    gitlet = new GitTrace('/tmp/test-repo');
  });

  describe('init', () => {
    it('should initialize git repository', async () => {
      const result = await gitlet.init();
      expect(result).toBe(true);
      expect(mockGitOps.init).toHaveBeenCalled();
    });
  });

  describe('isGitRepo', () => {
    it('should check if repository is git repo', async () => {
      const result = await gitlet.isGitRepo();
      expect(result).toBe(true);
      expect(mockGitOps.isGitRepo).toHaveBeenCalled();
    });
  });

  describe('getCommitInfo', () => {
    it('should get commit info', async () => {
      const result = await gitlet.getCommitInfo('test-hash');
      expect(result).toBeDefined();
      expect(mockGitOps.getCommitInfo).toHaveBeenCalledWith('test-hash');
    });
  });

  describe('resolveTraceabilityConflicts', () => {
    it('should return original traceability when no conflicts', async () => {
      // 模拟无冲突的情况
      mockGitOps.simulateMerge.mockResolvedValue({
        success: true,
        conflicts: []
      });

      const traceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      const result = await gitlet.resolveTraceabilityConflicts(
        'base', 'branch1', 'branch2', 'merge', traceability
      );

      expect(result).toEqual(traceability);
      expect(mockAnalyzer.analyzeUserResolutions).not.toHaveBeenCalled();
      expect(mockAdjuster.adjustTraceability).not.toHaveBeenCalled();
    });

    it('should resolve conflicts and adjust traceability', async () => {
      // 模拟有冲突的情况
      const conflicts = [{
        file_path: 'file1.txt',
        type: ConflictType.CONFLICT_CONTENTS
      }];

      mockGitOps.simulateMerge.mockResolvedValue({
        success: false,
        conflicts
      });

      const resolutions = {
        'file1.txt': {
          type: ResolutionType.MERGE,
          target: 'file1.txt'
        }
      };

      mockAnalyzer.analyzeUserResolutions.mockResolvedValue(resolutions);

      const originalTraceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      const adjustedTraceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      mockAdjuster.adjustTraceability.mockReturnValue(adjustedTraceability);

      const result = await gitlet.resolveTraceabilityConflicts(
        'base', 'branch1', 'branch2', 'merge', originalTraceability
      );

      expect(result).toEqual(adjustedTraceability);
      expect(mockAnalyzer.analyzeUserResolutions).toHaveBeenCalledWith('branch1', 'branch2', 'merge', conflicts);
      expect(mockAdjuster.adjustTraceability).toHaveBeenCalledWith(conflicts, resolutions, originalTraceability);
    });
  });
});