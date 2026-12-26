export const media = '/media/';
const image = (src, title, category) => ({src:media+src,title,category,kind:'image'});
const video = (src, title, category) => ({src:media+src,title,category,kind:'video',poster:media+'posters/'+src.split('/').pop().replace(/(?:-web)?\.mp4$/i,'.webp')});
export const templates = [
  image('templates/portrait-light.webp','黑白侧光','AI Portrait'),
  image('templates/portrait-studio.webp','棚拍光影','AI Portrait'),
  image('templates/portrait-mono.webp','黑白肖像','AI Portrait'),
  image('templates/fashion-green.webp','生日绿时尚写真','AI Fashion'),
  image('templates/fashion-horse.webp','红马时尚视觉','AI Fashion'),
  image('templates/fashion-echo.png','Echo 街头造型','AI Fashion'),
  image('templates/visual-raven.webp','乌鸦视觉','AI Visual'),
  image('templates/visual-eye.webp','巨眼场景','AI Visual'),
  image('templates/visual-fire.webp','火焰光影','AI Visual'),
  image('templates/trend-football.png','世界杯主题','AI Trend'),
  image('templates/trend-editorial.png','人物视觉信息流','AI Trend'),
  image('templates/trend-city.png','城市热点视觉','AI Trend'),
  video('ai/april-film.mp4','视觉短片','AI Video'),
  video('ai/football-motion.mp4','世界杯 · 踢球动态','AI Video'),
  video('ai/effect-03.mp4','视觉效果 03','AI Video'),
];
export const skillWorks = [
  video('ai/fable.mp4','寓言故事 / AI Storytelling','Skill'),
  video('ai/ai-drama.mp4','AI Drama','Skill','ai/ai-drama.png'),
  video('ai/fruit-house.mp4','Fruit House','Skill','ai/fruit-house.png'),
  video('ai/fruit-story.mp4','Fruit Story','Skill','ai/fruit-story.png'),
];
export const projects = [
  {
    id:'template-production', group:'ai', number:'01', title:'AI Image & Video Templates',
    cn:'AI 图片与视频模板策划及制作', cover:media+'templates/light.webp',
    summary:'从创意方向到生成测试，为三款 AI 影像应用制作可上线的图片与视频模板。',
    overview:'围绕用户上传照片后生成风格写真、创意图片及动态视频的产品功能，完成模板策划、提示词编写、效果测试与上线。',
    role:['趋势与产品需求分析','图片及视频提示词编写','生成测试、细节调整与上线确认'],
    process:['结合产品功能与海外趋势确定创意方向','使用 ChatGPT、Gemini 辅助构思和提示词编写','使用即梦生成图片，使用可灵、Seedance 测试视频','检查人物一致性、画面细节与动作表现，调整后上线'],
    tools:['ChatGPT','Gemini','即梦','可灵','Seedance'], works:templates,
    result:'参与 3 款 AI 影像应用的内容生产，累计完成并上线 1000+ 图片及视频模板。',
  },
  {
    id:'video-skill', group:'ai', number:'02', title:'AI Video Skill Planning',
    cn:'AI 视频 Skill 策划与开发', cover:media+'ai/ai-drama.webp',
    summary:'围绕热门视频玩法设计交互选项、内容生成规则与提示词。',
    overview:'基于 TikTok、YouTube 的 AI 视频内容趋势，为 AI 视频创作应用设计可复用的 Skill，让用户通过预设选项或自定义内容生成叙事视频。',
    role:['Skill 创意与交互流程设计','内容生成逻辑与提示词配置','使用 Codex 辅助修改，在内部前端环境测试并上传后台'],
    process:['研究热门 AI 视频玩法，确定故事方向','设计时长、人物数量、剧情与风格等选项','配置内容规则及图像、视频提示词','在模拟手机端的环境中测试流程并调整'],
    tools:['Codex','Prompt Engineering','AI Workflow'], works:skillWorks,
    result:'完成寓言故事、AI Drama、Fruit House 三个 Skill 的创意规划、交互流程、生成逻辑及提示词配置与测试。',
  },
  {
    id:'creative-collection', group:'ai', number:'03', title:'AI Creative Content Collection',
    cn:'AI 创意视觉内容作品集', cover:media+'templates/color.webp',
    summary:'汇集写真、风格化视觉与动态模板的代表作品。',
    overview:'以现有 AI 模板作品为基础，展示光影、色彩、主题与动态表达的视觉探索。',
    role:['视觉方向与模板创意','提示词设计及生成效果调整'],
    process:['确定主题与视觉方向','围绕主体、场景、构图、光影设计提示词','生成并检查最终画面'],
    tools:['即梦','可灵','Seedance'], works:templates,
    result:'展示现有图片和视频模板的代表样本。'
  },
  {
    id:'photo-social', group:'social', number:'04', title:'AI Photo App Social Media',
    cn:'AI 图片应用海外社媒内容运营', cover:media+'covers/social-photo.jpg',
    summary:'结合海外趋势，为 AI 图片应用策划平台内容与产品展示。',
    overview:'围绕 AI 图片应用的产品特点，参与 TikTok 和 Instagram 内容策划、素材制作与推广。',
    role:['海外趋势研究与选题','AI 写真及风格转换内容策划','视频制作、剪辑与发布'],
    process:['研究 AI 写真、照片转视频与风格转换趋势','结合产品功能规划效果展示主题','制作素材并剪辑成适合平台的短视频','观察发布反馈，调整内容方向'],
    tools:['TikTok','Instagram','AI 图片生成','视频剪辑'], works:[],
    result:'负责海外内容策划与产品推广。海外运营累计发布 90+ 视频，Instagram 粉丝达 2000+。',
  },
  {
    id:'video-social', group:'social', number:'05', title:'AI Video App Social Media',
    cn:'AI 视频应用海外社媒内容运营', cover:media+'covers/social-video.jpg',
    summary:'研究 AI 视频竞品与热门内容，规划创意脚本并制作推广素材。',
    overview:'负责 AI 视频创作应用 TikTok 内容运营，结合热门视频玩法开展创意策划、AI 素材制作和产品推广。',
    role:['趋势与竞品分析','视频创意与素材制作','剪辑及平台发布'],
    process:['拆解热门内容的开头、视觉与结构','结合产品能力规划创意与脚本','生成素材并完成剪辑','结合平台反馈调整内容'],
    tools:['TikTok','ChatGPT','Gemini','AI 视频工具'], works:[],
    result:'完成视频内容策划、AI 素材生产与产品推广工作。',
  },
  {
    id:'domestic-content', group:'domestic', number:'06', title:'Digital Content Marketing',
    cn:'国内新媒体内容策划与运营', cover:media+'social/account.jpg',
    summary:'从内容矩阵到短视频制作，探索平台表达与用户转化。',
    overview:'在重庆融佳人力资源有限公司搭建并运营抖音、小红书、微信公众号及视频号矩阵。另独立运营个人电影美学抖音账号。',
    role:['新媒体矩阵搭建与日常运营','选题、文案、图片设计及视频剪辑','数据复盘与内容优化'],
    process:['根据平台特点规划内容矩阵','完成选题、制作与发布','跟踪曝光、互动和咨询数据','结合反馈调整内容与发布策略'],
    tools:['抖音','小红书','微信公众号','视频号','视频剪辑'], works:[
      video('social/video-1-web.mp4','个人抖音作品 01','个人账号'),
      video('social/video-2-web.mp4','个人抖音作品 02','个人账号'),
      image('social/account.jpg','个人账号主页','账号截图'),
      image('social/detail-1.jpg','视频详情 01','发布效果'),
      image('social/detail-2.jpg','视频详情 02','发布效果')
    ],
    result:'企业新媒体累计产出 1000+ 图文及视频，20+ 篇高曝光内容，单篇浏览量达 5 万+。个人抖音账号累计增长粉丝 1 万+，爆款视频累计播放量 200 万+。',
  },
];
