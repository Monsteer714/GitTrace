"use strict";
Object.defineProperty(exports, "__esModule", { value: true });
exports.ResolutionType = exports.ConflictType = void 0;
/**
 * 冲突类型枚举，基于Git官方源码
 */
var ConflictType;
(function (ConflictType) {
    // 内容冲突
    ConflictType["CONFLICT_CONTENTS"] = "CONFLICT_CONTENTS";
    // 二进制内容冲突
    ConflictType["CONFLICT_BINARY"] = "CONFLICT_BINARY";
    // 文件与目录冲突
    ConflictType["CONFLICT_FILE_DIRECTORY"] = "CONFLICT_FILE_DIRECTORY";
    // 文件权限冲突
    ConflictType["CONFLICT_DISTINCT_MODES"] = "CONFLICT_DISTINCT_MODES";
    // 修改/删除冲突
    ConflictType["CONFLICT_MODIFY_DELETE"] = "CONFLICT_MODIFY_DELETE";
    // 重命名/重命名冲突
    ConflictType["CONFLICT_RENAME_RENAME"] = "CONFLICT_RENAME_RENAME";
    // 重命名碰撞冲突
    ConflictType["CONFLICT_RENAME_COLLIDES"] = "CONFLICT_RENAME_COLLIDES";
    // 重命名/删除冲突
    ConflictType["CONFLICT_RENAME_DELETE"] = "CONFLICT_RENAME_DELETE";
    // 目录重命名文件冲突
    ConflictType["CONFLICT_DIR_RENAME_FILE_IN_WAY"] = "CONFLICT_DIR_RENAME_FILE_IN_WAY";
    // 目录重命名碰撞冲突
    ConflictType["CONFLICT_DIR_RENAME_COLLISION"] = "CONFLICT_DIR_RENAME_COLLISION";
    // 目录重命名分散冲突
    ConflictType["CONFLICT_DIR_RENAME_SPLIT"] = "CONFLICT_DIR_RENAME_SPLIT";
})(ConflictType || (exports.ConflictType = ConflictType = {}));
/**
 * 解决方案类型
 */
var ResolutionType;
(function (ResolutionType) {
    // 合并内容
    ResolutionType["MERGE"] = "MERGE";
    // 重命名一个
    ResolutionType["RENAME_ONE"] = "RENAME_ONE";
    // 重命名两个
    ResolutionType["RENAME_BOTH"] = "RENAME_BOTH";
    // 删除两个
    ResolutionType["DELETE_BOTH"] = "DELETE_BOTH";
    // 删除一个
    ResolutionType["DELETE_ONE"] = "DELETE_ONE";
    // 保留文件
    ResolutionType["KEEP"] = "KEEP";
    // 删除文件
    ResolutionType["DELETE"] = "DELETE";
})(ResolutionType || (exports.ResolutionType = ResolutionType = {}));
//# sourceMappingURL=index.js.map