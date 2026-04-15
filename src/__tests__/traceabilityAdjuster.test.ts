/**
 * 追溯关系调整模块测试
 */
import { TraceabilityAdjuster } from '../modules/traceabilityAdjuster';
import { Conflict, ConflictType, Resolution, ResolutionType, Traceability } from '../types';

describe('TraceabilityAdjuster', () => {
  let adjuster: TraceabilityAdjuster;

  beforeEach(() => {
    adjuster = new TraceabilityAdjuster();
  });

  describe('adjustTraceability', () => {
    it('should handle merge resolution', () => {
      const conflicts: Conflict[] = [{
        file_path: 'file1.txt',
        type: ConflictType.CONFLICT_CONTENTS
      }];

      const resolutions: {[filePath: string]: Resolution} = {
        'file1.txt': {
          type: ResolutionType.MERGE,
          target: 'file1.txt'
        }
      };

      const traceability: Traceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      const result = adjuster.adjustTraceability(conflicts, resolutions, traceability);
      expect(result['file1.txt']).toEqual(traceability['file1.txt']);
    });

    it('should handle rename resolution', () => {
      const conflicts: Conflict[] = [{
        file_path: 'old-file.txt',
        type: ConflictType.CONFLICT_RENAME_RENAME
      }];

      const resolutions: {[filePath: string]: Resolution} = {
        'old-file.txt': {
          type: ResolutionType.RENAME_ONE,
          renamed: 'new-file.txt'
        }
      };

      const traceability: Traceability = {
        'old-file.txt': [{
          source: 'req1',
          target: 'old-file.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      const result = adjuster.adjustTraceability(conflicts, resolutions, traceability);
      expect(result['new-file.txt']).toBeDefined();
      expect(result['old-file.txt']).toBeUndefined();
      expect(result['new-file.txt'][0].target).toBe('new-file.txt');
    });

    it('should handle delete resolution', () => {
      const conflicts: Conflict[] = [{
        file_path: 'file1.txt',
        type: ConflictType.CONFLICT_MODIFY_DELETE
      }];

      const resolutions: {[filePath: string]: Resolution} = {
        'file1.txt': {
          type: ResolutionType.DELETE
        }
      };

      const traceability: Traceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }],
        'file2.txt': [{
          source: 'file1.txt',
          target: 'file2.txt',
          type: 'depends',
          timestamp: Date.now()
        }]
      };

      const result = adjuster.adjustTraceability(conflicts, resolutions, traceability);
      expect(result['file1.txt']).toBeUndefined();
      expect(result['file2.txt']).toHaveLength(0);
    });

    it('should handle keep resolution', () => {
      const conflicts: Conflict[] = [{
        file_path: 'file1.txt',
        type: ConflictType.CONFLICT_MODIFY_DELETE
      }];

      const resolutions: {[filePath: string]: Resolution} = {
        'file1.txt': {
          type: ResolutionType.KEEP,
          files: ['file1.txt']
        }
      };

      const traceability: Traceability = {
        'file1.txt': [{
          source: 'req1',
          target: 'file1.txt',
          type: 'implements',
          timestamp: Date.now()
        }]
      };

      const result = adjuster.adjustTraceability(conflicts, resolutions, traceability);
      expect(result['file1.txt']).toEqual(traceability['file1.txt']);
    });
  });
});