/**
 * 追溯关系调整模块
 * 负责根据冲突解决方案调整追溯关系
 */
import { Conflict, Resolution, ResolutionType, Traceability, Trace } from '../types';

/**
 * 追溯关系调整器类
 */
export class TraceabilityAdjuster {
  /**
   * 调整追溯关系
   * @param conflicts 冲突列表
   * @param resolutions 解决方案映射
   * @param traceability 原始追溯关系
   * @returns Traceability 调整后的追溯关系
   */
  adjustTraceability(
    conflicts: Conflict[],
    resolutions: {[filePath: string]: Resolution},
    traceability: Traceability
  ): Traceability {
    // 创建追溯关系的深拷贝
    const updatedTraceability: Traceability = JSON.parse(JSON.stringify(traceability));

    for (const conflict of conflicts) {
      const filePath = conflict.file_path;
      const resolution = resolutions[filePath];

      if (!resolution) {
        continue;
      }

      switch (resolution.type) {
        case ResolutionType.MERGE:
          // 合并两个类的追溯关系
          this.handleMergeResolution(filePath, resolution, updatedTraceability);
          break;

        case ResolutionType.RENAME_ONE:
        case ResolutionType.RENAME_BOTH:
          // 更新类记录路径和追溯关系中的路径引用
          this.handleRenameResolution(filePath, resolution, updatedTraceability);
          break;

        case ResolutionType.DELETE:
        case ResolutionType.DELETE_ONE:
        case ResolutionType.DELETE_BOTH:
          // 删除类记录和相关追溯关系
          this.handleDeleteResolution(filePath, resolution, updatedTraceability);
          break;

        case ResolutionType.KEEP:
          // 保持追溯信息，必要时更新路径
          this.handleKeepResolution(filePath, resolution, updatedTraceability);
          break;

        default:
          break;
      }
    }

    return updatedTraceability;
  }

  /**
   * 处理合并解决方案
   * @param filePath 文件路径
   * @param resolution 解决方案
   * @param traceability 追溯关系
   */
  private handleMergeResolution(
    filePath: string,
    resolution: Resolution,
    traceability: Traceability
  ): void {
    if (!resolution.target) {
      return;
    }

    // 这里简化处理，实际应该从两个分支获取追溯关系并合并
    // 假设当前文件的追溯关系已经包含了所有需要的信息
    if (traceability[filePath]) {
      if (resolution.target !== filePath) {
        traceability[resolution.target] = traceability[filePath];
        delete traceability[filePath];
      }
      // 如果target与filePath相同，不需要移动，保持原样
    }
  }

  /**
   * 处理重命名解决方案
   * @param filePath 文件路径
   * @param resolution 解决方案
   * @param traceability 追溯关系
   */
  private handleRenameResolution(
    filePath: string,
    resolution: Resolution,
    traceability: Traceability
  ): void {
    if (resolution.renamed_list) {
      // 两个都重命名
      resolution.renamed_list.forEach(newPath => {
        this.updatePathReferences(filePath, newPath, traceability);
      });
    } else if (resolution.renamed) {
      // 一个重命名
      this.updatePathReferences(filePath, resolution.renamed, traceability);
    }
  }

  /**
   * 处理删除解决方案
   * @param filePath 文件路径
   * @param resolution 解决方案
   * @param traceability 追溯关系
   */
  private handleDeleteResolution(
    filePath: string,
    resolution: Resolution,
    traceability: Traceability
  ): void {
    // 删除类记录
    delete traceability[filePath];

    // 删除相关追溯关系
    Object.keys(traceability).forEach(key => {
      traceability[key] = traceability[key].filter(trace => 
        trace.source !== filePath && trace.target !== filePath
      );
    });
  }

  /**
   * 处理保留解决方案
   * @param filePath 文件路径
   * @param resolution 解决方案
   * @param traceability 追溯关系
   */
  private handleKeepResolution(
    filePath: string,
    resolution: Resolution,
    traceability: Traceability
  ): void {
    if (resolution.files) {
      resolution.files.forEach(file => {
        if (file !== filePath) {
          this.updatePathReferences(filePath, file, traceability);
        }
      });
    }
  }

  /**
   * 更新路径引用
   * @param oldPath 旧路径
   * @param newPath 新路径
   * @param traceability 追溯关系
   */
  private updatePathReferences(
    oldPath: string,
    newPath: string,
    traceability: Traceability
  ): void {
    // 更新类记录路径
    if (traceability[oldPath]) {
      traceability[newPath] = traceability[oldPath];
      delete traceability[oldPath];
    }

    // 更新追溯关系中的路径引用
    Object.keys(traceability).forEach(key => {
      traceability[key] = traceability[key].map(trace => ({
        ...trace,
        source: trace.source === oldPath ? newPath : trace.source,
        target: trace.target === oldPath ? newPath : trace.target
      }));
    });
  }

  /**
   * 合并追溯关系
   * @param traces1 第一组追溯关系
   * @param traces2 第二组追溯关系
   * @returns Trace[] 合并后的追溯关系
   */
  private mergeTraces(traces1: Trace[], traces2: Trace[]): Trace[] {
    // 去重合并
    const uniqueTraces = new Map<string, Trace>();

    [...traces1, ...traces2].forEach(trace => {
      const key = `${trace.source}-${trace.target}-${trace.type}`;
      if (!uniqueTraces.has(key)) {
        uniqueTraces.set(key, trace);
      }
    });

    return Array.from(uniqueTraces.values());
  }
}