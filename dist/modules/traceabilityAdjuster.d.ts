/**
 * 追溯关系调整模块
 * 负责根据冲突解决方案调整追溯关系
 */
import { Conflict, Resolution, Traceability } from '../types';
/**
 * 追溯关系调整器类
 */
export declare class TraceabilityAdjuster {
    /**
     * 调整追溯关系
     * @param conflicts 冲突列表
     * @param resolutions 解决方案映射
     * @param traceability 原始追溯关系
     * @returns Traceability 调整后的追溯关系
     */
    adjustTraceability(conflicts: Conflict[], resolutions: {
        [filePath: string]: Resolution;
    }, traceability: Traceability): Traceability;
    /**
     * 处理合并解决方案
     * @param filePath 文件路径
     * @param resolution 解决方案
     * @param traceability 追溯关系
     */
    private handleMergeResolution;
    /**
     * 处理重命名解决方案
     * @param filePath 文件路径
     * @param resolution 解决方案
     * @param traceability 追溯关系
     */
    private handleRenameResolution;
    /**
     * 处理删除解决方案
     * @param filePath 文件路径
     * @param resolution 解决方案
     * @param traceability 追溯关系
     */
    private handleDeleteResolution;
    /**
     * 处理保留解决方案
     * @param filePath 文件路径
     * @param resolution 解决方案
     * @param traceability 追溯关系
     */
    private handleKeepResolution;
    /**
     * 更新路径引用
     * @param oldPath 旧路径
     * @param newPath 新路径
     * @param traceability 追溯关系
     */
    private updatePathReferences;
    /**
     * 合并追溯关系
     * @param traces1 第一组追溯关系
     * @param traces2 第二组追溯关系
     * @returns Trace[] 合并后的追溯关系
     */
    private mergeTraces;
}
