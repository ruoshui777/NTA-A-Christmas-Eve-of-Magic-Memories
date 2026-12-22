(()=>{const A=window.NTAAudio
// 事件表中每项是 音效、相对增益、背景音乐压低时长(ms)
const cues={
选身份:['choose'],继续:['next',.19,0],返回:['back',.24,0],确认:['focus',.32,0],查看提示:['spark',.31,0],输入一位:['input',.12,0],删除一位:['back',.14,0],错误:['oops',.55],正确:['unlock',.63],打开背包:['openbag'],关闭背包:['closebag'],选道具:['inspect',.42,0],收道具:['bag'],物件飞起:['fly',.52],点熄灯器:['switch'],点灯:['lamp'],走雪地:['footSnow',.48,0],开门:['doorwood'],门铃:['door'],魔杖盒:['box'],支付:['coin'],盖章:['stamp'],蝴蝶起飞:['wing',.44,0],
黄瓜画像:['portrait1'],西瓜画像:['portrait2'],西红柿画像:['portrait3'],破镜:['glass',.56,800],落下:['fall'],占卜:['oracle',.5],日期拨动:['tick',.38,0],解锁:['unlock'],怀表打开:['turn'],倒转:['rewind'],合怀表:['switch',.6],翻书:['page'],宝石出现:['gem'],宝石移动:['fly'],蝴蝶结打开:['ribbon'],熄灯:['blackout',.54,0],失灵:['stall'],守护神:['patronus',.69,0],
挥杖:['cast',.63],命中涂鸦:['paint'],相机维修:['switch'],对焦:['focus'],快门:['shutter',.62,0],吐相纸:['photo',.46,0],看照片:['zoom',.48,0],换照片:['photo',.46,0],收照片:['return',.5,0],海报:['sing'],烤肉:['sizzle'],唱歌:['sing'],墩墩:['meow',.52],回头:['turn'],胶片倒放:['rewind'],放映:['film'],女生探头:['fly',.24,0],小红花:['flower',.39,0],碎片出现:['memory'],合成:['join'],星星升空:['star',.52],树亮:['wish',.55,0],照片融树:['spark',.27,0],末轮烟花:['firework',.16,0],
揭蜡封:['seal'],抽信:['page'],展开一次:['fold',.75],收信:['page',.52],证书:['unlock'],申请报销:['stamp'],驳回:['oops'],保存成功:['save'],重新开始:['restart']}
window.NTACue=k=>{if(cues[k])return A.sound(...cues[k]);console.warn('未配置的声音',k)}
window.NTACue.events=cues
})()
