/**
 * 解决方案分析模块测试
 */
import { ResolutionAnalyzer } from '../modules/resolutionAnalyzer';
import { Conflict, ConflictType, ResolutionType } from '../types';

// 模拟GitOperations
jest.mock('../modules/gitOperations', () => {
  return {
    GitOperations: jest.fn(() => ({
      getCommitFiles: jest.fn().mockResolvedValue(['file1.txt', 'file2.txt', 'renamed-file.txt'])
    }))
  };
});

describe('ResolutionAnalyzer', () => {
  let analyzer: ResolutionAnalyzer;

  beforeEach(() => {
    analyzer = new ResolutionAnalyzer('/tmp/test-repo');
  });

  describe('analyzeUserResolutions', () => {
    it('should analyze modify-delete conflict resolution', async () => {
      const conflicts: Conflict[] = [{
        file_path: 'test.txt',
        type: ConflictType.CONFLICT_MODIFY_DELETE
      }];

      // 模拟getFileTree方法
      jest.spyOn(analyzer as any, 'getFileTree').mockResolvedValue(new Set(['test.txt']));

      const resolutions = await analyzer.analyzeUserResolutions('branch1', 'branch2', 'merge', conflicts);
      expect(resolutions['test.txt'].type).toBe(ResolutionType.KEEP);
      expect(resolutions['test.txt'].files).toEqual(['test.txt']);
    });

    it('should analyze contents conflict resolution', async () => {
      const conflicts: Conflict[] = [{
        file_path: 'test.txt',
        type: ConflictType.CONFLICT_CONTENTS
      }];

      // 模拟getFileTree方法
      jest.spyOn(analyzer as any, 'getFileTree').mockResolvedValue(new Set(['test.txt']));

      const resolutions = await analyzer.analyzeUserResolutions('branch1', 'branch2', 'merge', conflicts);
      expect(resolutions['test.txt'].type).toBe(ResolutionType.MERGE);
      expect(resolutions['test.txt'].target).toBe('test.txt');
    });

    it('should analyze rename resolution', async () => {
      const conflicts: Conflict[] = [{
        file_path: 'test.txt',
        type: ConflictType.CONFLICT_RENAME_RENAME
      }];

      // 模拟getFileTree方法
      jest.spyOn(analyzer as any, 'getFileTree').mockResolvedValue(new Set(['renamed-test.txt']));

      const resolutions = await analyzer.analyzeUserResolutions('branch1', 'branch2', 'merge', conflicts);
      expect(resolutions['test.txt'].type).toBe(ResolutionType.RENAME_ONE);
      expect(resolutions['test.txt'].renamed).toBe('renamed-test.txt');
    });

    it('should analyze delete resolution', async () => {
      const conflicts: Conflict[] = [{
        file_path: 'test.txt',
        type: ConflictType.CONFLICT_MODIFY_DELETE
      }];

      // 模拟getFileTree方法
      jest.spyOn(analyzer as any, 'getFileTree').mockResolvedValue(new Set([]));

      const resolutions = await analyzer.analyzeUserResolutions('branch1', 'branch2', 'merge', conflicts);
      expect(resolutions['test.txt'].type).toBe(ResolutionType.DELETE);
    });
  });
});