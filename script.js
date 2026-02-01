// Generator Modal Functions
function openGenerator(type) {
    const modal = document.getElementById('generator-modal');
    const container = document.getElementById('generator-container');
    
    let content = '';
    
    switch(type) {
        case 'couplet':
            content = getCoupletGenerator();
            break;
        case 'paper-cutting':
            content = getPaperCuttingGenerator();
            break;
        case 'wallpaper':
            content = getWallpaperGenerator();
            break;
        case 'video':
            content = getVideoGenerator();
            break;
    }
    
    container.innerHTML = content;
    modal.style.display = 'block';
    
    // Add event listeners after content is loaded
    setTimeout(() => {
        attachGeneratorListeners(type);
    }, 100);
}

function closeGenerator() {
    const modal = document.getElementById('generator-modal');
    modal.style.display = 'none';
}

// Close modal when clicking outside
window.onclick = function(event) {
    const modal = document.getElementById('generator-modal');
    if (event.target === modal) {
        closeGenerator();
    }
}

// Couplet Generator
function getCoupletGenerator() {
    return `
        <div class="generator">
            <h2 class="generator-title">🧧 对联生成器</h2>
            <div class="generator-form">
                <div class="form-group">
                    <label for="couplet-theme">主题选择：</label>
                    <select id="couplet-theme">
                        <option value="prosperity">prosperity - 繁荣昌盛</option>
                        <option value="happiness">happiness - 幸福美满</option>
                        <option value="health">health - 健康长寿</option>
                        <option value="success">success - 事业有成</option>
                        <option value="family">family - 家庭和睦</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="couplet-style">风格：</label>
                    <select id="couplet-style">
                        <option value="traditional">traditional - 传统典雅</option>
                        <option value="modern">modern - 现代时尚</option>
                        <option value="humorous">humorous - 幽默风趣</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="generateCouplet()">生成对联</button>
            </div>
            <div id="couplet-output" class="generator-output">
                <div class="output-placeholder">点击"生成对联"创建您的春联</div>
            </div>
        </div>
    `;
}

function generateCouplet() {
    const theme = document.getElementById('couplet-theme').value;
    const style = document.getElementById('couplet-style').value;
    const output = document.getElementById('couplet-output');
    
    // Simulated couplet generation based on theme and style
    const couplets = {
        prosperity: {
            traditional: {
                upper: '财源广进千家乐',
                lower: '福气盈门万户春',
                horizontal: '生意兴隆'
            },
            modern: {
                upper: '创新发展启新程',
                lower: '团结奋进创辉煌',
                horizontal: '勇攀高峰'
            },
            humorous: {
                upper: '马到成功钱到位',
                lower: '福到运到好运到',
                horizontal: '样样都到'
            }
        },
        happiness: {
            traditional: {
                upper: '春风得意花开早',
                lower: '福满人间喜事多',
                horizontal: '喜气盈门'
            },
            modern: {
                upper: '幸福生活节节高',
                lower: '美好时代天天新',
                horizontal: '笑口常开'
            },
            humorous: {
                upper: '笑口常开好彩头',
                lower: '心情愉快乐淘淘',
                horizontal: '开心就好'
            }
        },
        health: {
            traditional: {
                upper: '身体健康添福寿',
                lower: '家庭和睦享天伦',
                horizontal: '福寿康宁'
            },
            modern: {
                upper: '运动健身强体魄',
                lower: '快乐生活益身心',
                horizontal: '健康第一'
            },
            humorous: {
                upper: '多吃蔬菜少吃肉',
                lower: '早睡早起身体好',
                horizontal: '养生达人'
            }
        },
        success: {
            traditional: {
                upper: '事业有成登高峰',
                lower: '前程似锦展宏图',
                horizontal: '鹏程万里'
            },
            modern: {
                upper: '拼搏奋进创佳绩',
                lower: '开拓创新谱新篇',
                horizontal: '勇创辉煌'
            },
            humorous: {
                upper: '升职加薪样样有',
                lower: '工作顺利处处好',
                horizontal: '步步高升'
            }
        },
        family: {
            traditional: {
                upper: '家和万事兴旺盛',
                lower: '人寿年丰福满堂',
                horizontal: '阖家欢乐'
            },
            modern: {
                upper: '温馨家庭充满爱',
                lower: '幸福生活乐无边',
                horizontal: '家庭美满'
            },
            humorous: {
                upper: '老婆孩子热炕头',
                lower: '柴米油盐酱醋茶',
                horizontal: '生活美满'
            }
        }
    };
    
    const selectedCouplet = couplets[theme][style];
    
    output.innerHTML = `
        <div class="generated-content">
            <div style="background: linear-gradient(135deg, #d4145a, #8b0000); padding: 2rem; border-radius: 15px; color: #ffd700;">
                <div style="font-size: 1.5rem; font-weight: bold; padding: 1rem; border: 3px solid #ffd700; margin-bottom: 1rem; text-align: center;">
                    ${selectedCouplet.upper}
                </div>
                <div style="font-size: 1.5rem; font-weight: bold; padding: 1rem; border: 3px solid #ffd700; margin-bottom: 1rem; text-align: center;">
                    ${selectedCouplet.lower}
                </div>
                <div style="font-size: 1.8rem; font-weight: bold; padding: 1rem; background: #ffd700; color: #8b0000; text-align: center; border-radius: 10px;">
                    ${selectedCouplet.horizontal}
                </div>
            </div>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="downloadCouplet()">下载图片</button>
        </div>
    `;
}

function downloadCouplet() {
    alert('对联图片已生成！在实际应用中，这里会下载高质量的对联图片文件。');
}

// Paper Cutting Generator
function getPaperCuttingGenerator() {
    return `
        <div class="generator">
            <h2 class="generator-title">❄️ 窗花设计器</h2>
            <div class="generator-form">
                <div class="form-group">
                    <label for="paper-pattern">图案选择：</label>
                    <select id="paper-pattern">
                        <option value="horse">horse - 骏马图</option>
                        <option value="flower">flower - 梅花图</option>
                        <option value="dragon">dragon - 龙凤呈祥</option>
                        <option value="blessing">blessing - 福字图</option>
                        <option value="lantern">lantern - 灯笼图</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="paper-complexity">复杂度：</label>
                    <select id="paper-complexity">
                        <option value="simple">simple - 简约</option>
                        <option value="medium">medium - 中等</option>
                        <option value="complex">complex - 繁复</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="paper-color">颜色：</label>
                    <select id="paper-color">
                        <option value="red">red - 中国红</option>
                        <option value="gold">gold - 金色</option>
                        <option value="pink">pink - 粉红</option>
                        <option value="multi">multi - 多彩</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="generatePaperCutting()">生成窗花</button>
            </div>
            <div id="paper-output" class="generator-output">
                <div class="output-placeholder">点击"生成窗花"创建您的剪纸图案</div>
            </div>
        </div>
    `;
}

function generatePaperCutting() {
    const pattern = document.getElementById('paper-pattern').value;
    const complexity = document.getElementById('paper-complexity').value;
    const color = document.getElementById('paper-color').value;
    const output = document.getElementById('paper-output');
    
    const colorMap = {
        red: '#d4145a',
        gold: '#ffd700',
        pink: '#ff6b9d',
        multi: 'url(#gradient)'
    };
    
    const selectedColor = colorMap[color];
    
    let svgContent = '';
    
    switch(pattern) {
        case 'horse':
            svgContent = `
                <svg viewBox="0 0 200 200" style="width: 300px; height: 300px;">
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4145a;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#ffd700;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="90" fill="${selectedColor}" opacity="0.9"/>
                    <path d="M80,60 Q70,50 60,60 L65,70 Q75,60 80,60 M120,60 Q130,50 140,60 L135,70 Q125,60 120,60" fill="#fff"/>
                    <ellipse cx="100" cy="100" rx="60" ry="50" fill="${selectedColor}"/>
                    <path d="M70,90 Q60,100 70,110 L80,100 Z M130,90 Q140,100 130,110 L120,100 Z" fill="#fff"/>
                    <rect x="85" y="130" width="30" height="40" fill="${selectedColor}"/>
                    <circle cx="100" cy="85" r="25" fill="#fff" opacity="0.3"/>
                </svg>
            `;
            break;
        case 'flower':
            svgContent = `
                <svg viewBox="0 0 200 200" style="width: 300px; height: 300px;">
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4145a;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#ffd700;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="85" fill="${selectedColor}"/>
                    <circle cx="100" cy="50" r="25" fill="#fff" opacity="0.8"/>
                    <circle cx="100" cy="150" r="25" fill="#fff" opacity="0.8"/>
                    <circle cx="50" cy="100" r="25" fill="#fff" opacity="0.8"/>
                    <circle cx="150" cy="100" r="25" fill="#fff" opacity="0.8"/>
                    <circle cx="70" cy="70" r="20" fill="#fff" opacity="0.7"/>
                    <circle cx="130" cy="70" r="20" fill="#fff" opacity="0.7"/>
                    <circle cx="70" cy="130" r="20" fill="#fff" opacity="0.7"/>
                    <circle cx="130" cy="130" r="20" fill="#fff" opacity="0.7"/>
                    <circle cx="100" cy="100" r="20" fill="${selectedColor}"/>
                </svg>
            `;
            break;
        case 'dragon':
            svgContent = `
                <svg viewBox="0 0 200 200" style="width: 300px; height: 300px;">
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4145a;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#ffd700;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="90" fill="${selectedColor}"/>
                    <path d="M50,100 Q75,50 100,100 Q125,150 150,100" stroke="#fff" stroke-width="8" fill="none"/>
                    <circle cx="75" cy="75" r="15" fill="#fff"/>
                    <circle cx="125" cy="125" r="15" fill="#fff"/>
                    <path d="M40,90 L60,90 L50,70 Z" fill="#ffd700"/>
                    <path d="M140,110 L160,110 L150,130 Z" fill="#ffd700"/>
                </svg>
            `;
            break;
        case 'blessing':
            svgContent = `
                <svg viewBox="0 0 200 200" style="width: 300px; height: 300px;">
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4145a;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#ffd700;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <circle cx="100" cy="100" r="90" fill="${selectedColor}"/>
                    <text x="100" y="130" font-size="100" font-weight="bold" fill="#ffd700" text-anchor="middle" font-family="KaiTi, serif">福</text>
                </svg>
            `;
            break;
        case 'lantern':
            svgContent = `
                <svg viewBox="0 0 200 200" style="width: 300px; height: 300px;">
                    <defs>
                        <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                            <stop offset="0%" style="stop-color:#d4145a;stop-opacity:1" />
                            <stop offset="50%" style="stop-color:#ffd700;stop-opacity:1" />
                            <stop offset="100%" style="stop-color:#ff6b9d;stop-opacity:1" />
                        </linearGradient>
                    </defs>
                    <ellipse cx="100" cy="100" rx="50" ry="70" fill="${selectedColor}"/>
                    <ellipse cx="100" cy="50" rx="25" ry="10" fill="#ffd700"/>
                    <ellipse cx="100" cy="150" rx="25" ry="10" fill="#ffd700"/>
                    <rect x="98" y="30" width="4" height="20" fill="#ffd700"/>
                    <rect x="98" y="150" width="4" height="20" fill="#ffd700"/>
                    <line x1="60" y1="100" x2="140" y2="100" stroke="#ffd700" stroke-width="3"/>
                    <circle cx="100" cy="100" r="15" fill="#fff" opacity="0.5"/>
                </svg>
            `;
            break;
    }
    
    output.innerHTML = `
        <div class="generated-content">
            <div style="background: white; padding: 2rem; border-radius: 15px;">
                ${svgContent}
                <p style="margin-top: 1rem; color: #2d0a0a; font-weight: bold;">
                    图案: ${pattern} | 复杂度: ${complexity} | 颜色: ${color}
                </p>
            </div>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="downloadPaperCutting()">下载图片</button>
        </div>
    `;
}

function downloadPaperCutting() {
    alert('窗花图片已生成！在实际应用中，这里会下载高质量的窗花图片文件。');
}

// Wallpaper Generator
function getWallpaperGenerator() {
    return `
        <div class="generator">
            <h2 class="generator-title">🖼️ 壁纸创作器</h2>
            <div class="generator-form">
                <div class="form-group">
                    <label for="wallpaper-theme">主题：</label>
                    <select id="wallpaper-theme">
                        <option value="traditional">traditional - 传统中国风</option>
                        <option value="modern">modern - 现代简约</option>
                        <option value="festive">festive - 喜庆热闹</option>
                        <option value="elegant">elegant - 典雅高贵</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="wallpaper-resolution">分辨率：</label>
                    <select id="wallpaper-resolution">
                        <option value="phone">Phone - 1080x1920</option>
                        <option value="desktop">Desktop - 1920x1080</option>
                        <option value="tablet">Tablet - 2048x1536</option>
                        <option value="4k">4K - 3840x2160</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="wallpaper-element">元素：</label>
                    <select id="wallpaper-element">
                        <option value="horse">horse - 骏马</option>
                        <option value="lantern">lantern - 灯笼</option>
                        <option value="fireworks">fireworks - 烟花</option>
                        <option value="blessing">blessing - 福字</option>
                        <option value="plum">plum - 梅花</option>
                    </select>
                </div>
                <button class="btn btn-primary" onclick="generateWallpaper()">生成壁纸</button>
            </div>
            <div id="wallpaper-output" class="generator-output">
                <div class="output-placeholder">点击"生成壁纸"创建您的新年壁纸</div>
            </div>
        </div>
    `;
}

function generateWallpaper() {
    const theme = document.getElementById('wallpaper-theme').value;
    const resolution = document.getElementById('wallpaper-resolution').value;
    const element = document.getElementById('wallpaper-element').value;
    const output = document.getElementById('wallpaper-output');
    
    const themes = {
        traditional: 'linear-gradient(135deg, #8b0000 0%, #d4145a 50%, #8b0000 100%)',
        modern: 'linear-gradient(135deg, #ff6b9d 0%, #d4145a 50%, #ffd700 100%)',
        festive: 'linear-gradient(135deg, #d4145a 0%, #ffd700 25%, #d4145a 50%, #ffd700 75%, #d4145a 100%)',
        elegant: 'linear-gradient(135deg, #2d0a0a 0%, #8b0000 50%, #d4145a 100%)'
    };
    
    const selectedGradient = themes[theme];
    
    output.innerHTML = `
        <div class="generated-content">
            <div style="background: ${selectedGradient}; width: 100%; height: 400px; border-radius: 15px; position: relative; overflow: hidden; display: flex; align-items: center; justify-content: center;">
                <div style="color: #ffd700; font-size: 3rem; font-weight: bold; text-shadow: 2px 2px 4px rgba(0,0,0,0.5); z-index: 10;">
                    ${element === 'horse' ? '🐴' : element === 'lantern' ? '🏮' : element === 'fireworks' ? '🎆' : element === 'blessing' ? '福' : '🌸'}
                </div>
                <div style="position: absolute; top: 20px; left: 20px; color: #ffd700; font-size: 1.5rem; font-weight: bold;">2025</div>
                <div style="position: absolute; bottom: 20px; right: 20px; color: #ffd700; font-size: 1.2rem;">新春快乐</div>
            </div>
            <p style="margin-top: 1rem; color: #2d0a0a;">
                主题: ${theme} | 分辨率: ${resolution} | 元素: ${element}
            </p>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="downloadWallpaper()">下载壁纸</button>
        </div>
    `;
}

function downloadWallpaper() {
    alert('壁纸已生成！在实际应用中，这里会下载指定分辨率的高质量壁纸文件。');
}

// Video Generator
function getVideoGenerator() {
    return `
        <div class="generator">
            <h2 class="generator-title">🎬 新年视频生成器</h2>
            <div class="generator-form">
                <div class="form-group">
                    <label for="video-style">视频风格：</label>
                    <select id="video-style">
                        <option value="greeting">greeting - 新年祝福</option>
                        <option value="celebration">celebration - 庆典氛围</option>
                        <option value="family">family - 家庭温馨</option>
                        <option value="business">business - 商务拜年</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="video-duration">时长：</label>
                    <select id="video-duration">
                        <option value="15">15秒</option>
                        <option value="30">30秒</option>
                        <option value="60">60秒</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="video-music">背景音乐：</label>
                    <select id="video-music">
                        <option value="traditional">traditional - 传统音乐</option>
                        <option value="modern">modern - 现代流行</option>
                        <option value="orchestral">orchestral - 管弦乐</option>
                        <option value="none">none - 无音乐</option>
                    </select>
                </div>
                <div class="form-group">
                    <label for="video-text">祝福语：</label>
                    <textarea id="video-text" rows="3" placeholder="输入您的新年祝福语...">新春快乐，万事如意！</textarea>
                </div>
                <button class="btn btn-primary" onclick="generateVideo()">生成视频</button>
            </div>
            <div id="video-output" class="generator-output">
                <div class="output-placeholder">点击"生成视频"创建您的新年视频</div>
            </div>
        </div>
    `;
}

function generateVideo() {
    const style = document.getElementById('video-style').value;
    const duration = document.getElementById('video-duration').value;
    const music = document.getElementById('video-music').value;
    const text = document.getElementById('video-text').value;
    const output = document.getElementById('video-output');
    
    // Simulate video generation
    output.innerHTML = `
        <div class="generated-content">
            <div style="background: linear-gradient(135deg, #1a0000, #8b0000, #d4145a); width: 100%; height: 400px; border-radius: 15px; position: relative; overflow: hidden; display: flex; flex-direction: column; align-items: center; justify-content: center;">
                <div style="position: absolute; top: 0; left: 0; width: 100%; height: 100%; background: radial-gradient(circle, rgba(255,215,0,0.2) 0%, transparent 70%); animation: pulse 2s ease-in-out infinite;"></div>
                <div style="font-size: 4rem; margin-bottom: 1rem; z-index: 10;">🎆</div>
                <div style="color: #ffd700; font-size: 2rem; font-weight: bold; text-align: center; padding: 0 2rem; z-index: 10; text-shadow: 2px 2px 4px rgba(0,0,0,0.5);">
                    ${text}
                </div>
                <div style="position: absolute; bottom: 20px; color: #ffd700; font-size: 1rem; z-index: 10;">
                    时长: ${duration}秒 | 音乐: ${music}
                </div>
                <div style="position: absolute; top: 50%; left: 50%; transform: translate(-50%, -50%); font-size: 5rem; opacity: 0.2; z-index: 1;">▶️</div>
            </div>
            <p style="margin-top: 1rem; color: #2d0a0a;">
                风格: ${style} | 时长: ${duration}秒 | 音乐: ${music}
            </p>
            <button class="btn btn-primary" style="margin-top: 1rem;" onclick="downloadVideo()">下载视频</button>
        </div>
    `;
}

function downloadVideo() {
    alert('新年视频已生成！在实际应用中，这里会下载高质量的MP4视频文件。');
}

// Attach event listeners based on generator type
function attachGeneratorListeners(type) {
    // Event listeners are now handled by inline onclick handlers
    // This function can be used for additional setup if needed
}

// Add some interactive effects
document.addEventListener('DOMContentLoaded', function() {
    // Add hover effects to feature cards
    const featureCards = document.querySelectorAll('.feature-card');
    featureCards.forEach(card => {
        card.addEventListener('mouseenter', function() {
            this.style.transform = 'translateY(-10px) scale(1.02)';
        });
        
        card.addEventListener('mouseleave', function() {
            this.style.transform = 'translateY(0) scale(1)';
        });
    });
});
