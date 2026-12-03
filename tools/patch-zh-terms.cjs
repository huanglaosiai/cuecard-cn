const fs = require('fs');

const files = [
  'cuecard-mobile/ios/CueCard/CueCard/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCard/InfoPlist.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWidgets/Localizable.xcstrings',
  'cuecard-mobile/ios/CueCard/CueCardWatch/Localizable.xcstrings',
];

const terms = {
  Auto: '自动', Center: '居中', Landscape: '横屏', Portrait: '竖屏', Left: '左对齐', Right: '右对齐',
  'Floating Window Layout': '悬浮窗口布局', 'Floating Window Rotation': '悬浮窗口旋转', 'Viewer Text Size': '阅读器文字大小',
  '%@ Copy': '复制 %@', '%lld of %lld': '%lld / %lld', '%lld fps': '%lld 帧/秒',
  Accept: '接受', 'Action Button': '操作按钮', Anchor: '锚点', 'Add Anchor': '添加锚点', 'Add Anchors': '添加锚点',
  'AI Features': 'AI 功能', 'Apple Watch': 'Apple Watch', Ask: '询问', Back: '返回', Beta: 'Beta 版', Blue: '蓝色',
  Bold: '粗体', 'Bold and Italic': '粗体和斜体', Cards: '卡片', 'Card %lld': '卡片 %lld', 'Current card': '当前卡片',
  'Destination card': '目标卡片', 'Cards Timer': '卡片计时器', Cinematic: '电影效果', Create: '创建', Current: '当前',
  Dark: '深色', Decks: '卡组', 'Delete Collection': '删除集合', Dismiss: '忽略', Done: '完成', Duration: '时长', Earlier: '更早',
  Favorite: '收藏', 'Find Your Takes': '查找录制视频', 'Frame Rate': '帧率', 'Follow Me AI': '跟随我 AI', 'Get Started': '开始使用',
  Green: '绿色', 'Help AI': 'AI 帮助', 'Keep Decks on the Watch': '在 Apple Watch 上保留卡组', 'Keep Your Place': '保留阅读位置',
  'Know When Time Is Running Out': '了解剩余时间', Large: '大', 'Library & Saving': '文稿库与保存', Light: '浅色', Listening: '正在听取',
  'Make Bold': '设为粗体', 'Make Italic': '设为斜体', Medium: '中', Mirror: '镜像', Name: '名称', 'New Collection': '新建集合',
  'New Deck': '新建卡组', 'Next Anchor': '下一个锚点', 'No Decks Yet': '暂无卡组', 'No Takes Yet': '暂无录制视频',
  'Not listening': '未在听取', Off: '关闭', 'On Apple Watch': '在 Apple Watch 上', 'Open Cards': '打开卡片',
  'Organize in Collections': '按集合整理', Overtime: '超时', 'Pause Recording': '暂停录制', Pitch: '音高', Play: '播放',
  'Record in CueCard': '在 CueCard 中录制', 'Record with Cards': '使用卡片录制', 'Recording duration': '录制时长', Reel: '短视频',
  Remove: '移除', Resolution: '分辨率', Save: '保存', 'Saving video…': '正在保存视频…', Session: '会话', Share: '分享', Shorts: '短视频',
  'Show Takes': '显示录制视频', Small: '小', Speech: '语音', Stabilization: '防抖', 'Start Overlay': '开始悬浮显示', 'Stay on Screen': '保持显示',
  'Stop Anyway': '仍然停止', Takes: '录制视频', Talks: '演讲', Teleprompter: '提词器', Timer: '计时器', 'Text Above Camera': '相机上方显示文字',
  'Take %lld': '录制视频 %lld', 'Turn Cards': '翻卡', 'Turn Cue Card': '翻转提示卡', Unfavorite: '取消收藏', 'Use Over Other Apps': '在其他应用上方使用',
  'Where Takes Are Kept': '录制视频保存位置', Writing: '编写中', 'What\'s New': '更新内容',
  'Change in Settings': '在设置中更改', 'Change Speed': '更改速度', 'Change Storage Folder': '更改存储文件夹', 'Change Text Size and Colors': '更改文字大小和颜色',
  'Close Overlay': '关闭悬浮窗口', 'Count Down Before Scrolling': '滚动前倒计时', 'Countdown seconds': '倒计时秒数', 'Counts Up': '正计时',
  'Current Edit': '当前编辑', 'Date Created': '创建日期', 'Date Edited': '编辑日期', 'Delete a Take': '删除录制视频',
  'Delete All Scripts': '删除所有脚本', 'Enter a title for your note': '输入脚本标题', 'Favorite a Take': '收藏录制视频',
  'Flip Camera': '翻转相机', 'Floating Teleprompter': '悬浮提词器', 'Floating Window Text Size': '悬浮窗口文字大小',
  'Hide Advanced Settings': '隐藏高级设置', 'Import a Text File': '导入文本文件', 'Imported Script': '导入的脚本', 'Keep Editing': '继续编辑',
  'Keep on Apple Watch': '保留在 Apple Watch 上', 'Keep Using Folder': '继续使用文件夹', 'Keep Writing': '继续编写', 'Lock Screen': '锁定屏幕',
  'Make Camera Larger': '放大相机画面', 'Make Camera Smaller': '缩小相机画面', 'Mirror Front Camera': '镜像前置摄像头',
  'Move the Camera Window': '移动相机窗口', 'Move to Bottom': '移至底部', 'Move to Other Side': '移至另一侧', 'Move to Top': '移至顶部',
  'New Album': '新建相册', 'No Results': '无结果', 'No Scripts Yet': '暂无脚本', 'No suggestions': '暂无建议', 'Not Now': '暂不',
  'Not saved yet': '尚未保存', 'Note title': '脚本标题', Notes: '脚本', 'Nothing Before': '前面没有内容', 'Open a Script': '打开脚本',
  'Open Settings': '打开设置', 'Opens Version History': '打开版本历史记录', 'Pick a Mode': '选择模式', 'Play a Take': '播放录制视频',
  'Play and Pause': '播放和暂停', 'Previous Anchor': '上一个锚点', 'Privacy policy': '隐私政策', 'Rate Answers': '为回答评分',
  'Read Cards on Your Wrist': '在手腕上阅读卡片', 'Read from the Lock Screen': '从锁定屏幕阅读', 'Read Over the Camera': '在相机上方阅读',
  'Reading Guide': '阅读引导线', 'Reading Guide Line': '阅读引导线', 'Record Video': '录制视频', 'Report a Translation Mistake': '报告翻译错误',
  'Resolution': '分辨率', 'Save Note': '保存脚本', 'Save Your Work': '保存你的内容', 'Saved': '已保存', 'Scroll by Hand': '手动滚动',
  'Search Help': '搜索帮助', 'Send Rating': '发送评分', 'Settings & Timer': '设置和计时器', 'Show on Lock Screen': '在锁定屏幕上显示',
  'Shows Lock Screen instructions': '显示锁定屏幕说明', 'Something Went Wrong': '出了点问题', 'Sort By': '排序方式', 'Start Teleprompter': '启动提词器',
  'Start reading': '开始阅读', 'Stop Recording': '停止录制', 'Stop Using Folder': '停止使用文件夹', 'Stop Using Storage Folder': '停止使用存储文件夹',
  'Storage Folder Can\'t Be Reached': '无法访问存储文件夹', 'Suggestions AI': 'AI 建议', 'Sync with Teleprompter': '与提词器同步',
  'Teleprompter Editor Text Size': '提词器编辑器文字大小', 'Teleprompter Text Size': '提词器文字大小', 'Teleprompter Timer': '提词器计时器',
  'The microphone couldn\'t start': '无法启动麦克风', 'Timer Colors': '计时器颜色', 'Trigger Test Crash': '触发测试崩溃', 'Turn Off Follow Me AI': '关闭跟随我 AI',
  'Unfavorite': '取消收藏', 'Unsaved Changes': '未保存的更改', 'Version History': '版本历史记录', 'Video saved to Photos': '视频已保存到照片',
  'Warn in Last': '在最后阶段警告', 'Your Privacy': '你的隐私', 'Your Scripts Aren\'t Backed Up': '你的脚本未备份',
};

for (const file of files) {
  const data = JSON.parse(fs.readFileSync(file, 'utf8'));
  for (const [key, value] of Object.entries(terms)) {
    if (data.strings[key]?.localizations?.['zh-Hans']?.stringUnit) {
      data.strings[key].localizations['zh-Hans'].stringUnit.value = value;
    }
  }
  fs.writeFileSync(file, JSON.stringify(data, null, 2) + '\n');
}
