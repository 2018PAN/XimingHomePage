import { InlineCode } from "@/once-ui/components";
import aboutStyles from "@/components/about/about.module.scss";

const createI18nContent = (t) => {
    const isZh = t("locale") === "zh";

    const person = {
        firstName: isZh ? '晰明' : 'Ximing',
        lastName: isZh ? '王' : 'Wang',
        get name() {
            return isZh ? `${this.lastName}${this.firstName}` : `${this.firstName} ${this.lastName}`;
        },
        role: isZh ? '香港科技大学（广州）社会枢纽 UGOD PhD' : 'PhD, UGOD @ HKUST(GZ)',
        avatar: '/images/avatar.jpg',
        location: 'Asia/Shanghai',
        languages: isZh ? ['英语', '中文'] : ['English', 'Chinese']
    }

    const newsletter = {
        display: false,
        title: <>Subscribe to {person.firstName}'s Newsletter</>,
        description: <>I occasionally write about design, technology, and share thoughts on the intersection of creativity and engineering.</>
    }

    const social = [
        {
            name: 'GitHub',
            icon: 'github',
            link: 'https://github.com/2018PAN',
        },
        {
            name: 'Steam',
            icon: 'steam',
            link: 'https://steamcommunity.com/id/simonwangcn/',
        },
        {
            name: isZh ? '邮件' : 'Email',
            icon: 'email',
            link: 'mailto:simonwangcn@qq.com',
        },
    ]

    const home = {
        label: isZh ? '首页' : 'Home',
        title: isZh ? `${person.name} 的主页` : `${person.name}'s Portfolio`,
        }

    const about = {
        label: isZh ? '关于我' : 'About',
        title: isZh ? `${person.name} 的个人简介` : `About ${person.name}`,
        description: isZh ? `认识来自 ${person.location} 的 ${person.role} ${person.name}` : `Meet ${person.name}, ${person.role} from ${person.location}`,
        tableOfContent: {
            display: true,
            subItems: false
        },
        avatar: {
            display: true
        },
        calendar: {
            display: false,
            link: 'https://cal.com'
        },
        intro: {
            display: true,
            title: isZh ? '个人简介' : 'Introduction',
            plainDescription: isZh
                ? '我是王晰明，目前在香港科技大学（广州）社会枢纽城市治理与设计学域（UGOD）攻读 PhD。我感兴趣的方向聚焦于地理数据处理、GeoAI 与制图可视化，致力于将复杂的地理空间数据转化为富有洞察力的空间分析与地图表达。欢迎学术交流与合作！'
                : "I'm Ximing Wang, currently a PhD student in the Urban Governance and Design (UGOD) Thrust under the Society Hub at HKUST(GZ). My interests center on geospatial data processing, GeoAI, and cartographic visualization—transforming complex spatial data into insightful spatial analysis and map designs. Always open to academic exchanges and collaborations!",
            description: (
                <p style={{ lineHeight: '1.75', fontSize: '1.15rem' }}>
                    {isZh
                        ? '我是王晰明，目前在香港科技大学（广州）社会枢纽城市治理与设计学域（UGOD）攻读 PhD。我感兴趣的方向聚焦于地理数据处理、GeoAI 与制图可视化，致力于将复杂的地理空间数据转化为富有洞察力的空间分析与地图设计。非常欢迎各位同行与朋友交流合作！'
                        : "I'm Ximing Wang, currently a PhD student in the Urban Governance and Design (UGOD) Thrust under the Society Hub at HKUST(GZ). My research interests center on geospatial data processing, GeoAI, and cartographic visualization, turning complex spatial data into insightful spatial analysis and map designs. Feel free to reach out for academic exchanges and collaborations!"}
                </p>
            )
        },
        work: {
            display: false, // 你的经历被隐藏了，保持不变
            title: 'Work Experience',
            experiences: [{
                company: 'TUM', // 👈 随便填个词占位，用来骗过 SEO 引擎防报错
                timeframe: '',
                role: '',
                achievements: [],
                images: []
            }]
        },
        studies: {
            display: true,
            title: isZh ? '教育背景' : 'Education',
            institutions: [
                {
                    name: isZh ? '香港科技大学（广州）' : 'The Hong Kong University of Science and Technology (Guangzhou)',
                    description: (
                        <div className={aboutStyles.eduRow}>
                            <div className={aboutStyles.eduLogo}>
                                <img src="/images/HKUST_GZ.png" alt="HKUST(GZ) Logo" className={aboutStyles.hkustLogo} style={{ width: '80%', height: 'auto', display: 'block', marginTop: '4px' }} />
                            </div>

                            <div style={{ flex: 1, paddingTop: '4px' }}>
                                <div className={aboutStyles.eduHeader}>
                                    <p style={{ fontWeight: '600', margin: '0', fontSize: '1.1rem', color: 'var(--neutral-on-background-strong)' }}>
                                        {isZh ? '城市治理与设计 PhD' : 'PhD in Urban Governance and Design'}
                                    </p>
                                    <span style={{ fontSize: '1rem', color: 'var(--neutral-on-background-medium)', whiteSpace: 'nowrap' }}>
                                        {isZh ? '2027 - 至今' : '2027 - Present'}
                                    </span>
                                </div>

                                <p style={{ margin: '0 12px 16px 0', fontSize: '1rem', opacity: 0.9, lineHeight: '1.5' }}>
                                    {isZh
                                        ? '社会枢纽（Society Hub）UGOD 学域，聚焦地理数据处理、GeoAI、制图可视化及跨学科城市空间研究。'
                                        : 'Society Hub (UGOD Thrust), focusing on geospatial data processing, GeoAI, cartographic visualization, and interdisciplinary urban spatial research.'}
                                </p>
                            </div>
                        </div>
                    ),
                },
                {
                    name: isZh ? '慕尼黑工业大学' : 'Technical University of Munich',
                    description: (
                        <div className={aboutStyles.eduRow}>
                            <div className={aboutStyles.eduLogo}>
                                <img src="/images/TUM.svg" alt="TUM Logo" style={{ width: '95%', height: 'auto', display: 'block', marginTop: '12px', marginBottom: '12px' }} />
                                <img src="/images/Carto.svg" alt="Carto Logo" style={{ width: '55%', height: 'auto', display: 'block' }} />
                            </div>

                            <div style={{ flex: 1, paddingTop: '4px' }}>
                                <div className={aboutStyles.eduHeader}>
                                    <p style={{ fontWeight: '600', margin: '0', fontSize: '1.1rem', color: 'var(--neutral-on-background-strong)' }}>
                                        {isZh ? '制图学 理学硕士' : 'Master of Science in Cartography'}
                                    </p>
                                    <span style={{ fontSize: '1rem', color: 'var(--neutral-on-background-medium)', whiteSpace: 'nowrap' }}>
                                        2024 - 2026
                                    </span>
                                </div>

                                <p style={{ margin: '0 12px 16px 0', fontSize: '1rem', opacity: 0.9, lineHeight: '1.5', }}>
                                    {isZh
                                        ? 'Erasmus+ 联合硕士项目，专注于空间数据科学、Web 制图和地理可视化，由慕尼黑工大、维也纳工大、德累斯顿工大和特温特大学联合举办。'
                                        : 'Cartography M.Sc. is a four semester Master of Science Programme of four universities in Munich, Vienna, Dresden and Twente. It focusses on a broad education in cartography and geoinformatics.'}
                                </p>

                                <a href="https://cartographymaster.eu/" target="_blank" rel="noopener noreferrer" style={{ textDecoration: 'underline', fontWeight: 'bold', fontSize: '0.9rem', color: 'var(--brand-primary)' }}>
                                    {isZh ? '🌐 访问项目官网 ↗' : '🌐 Official Program Website ↗'}
                                </a>
                            </div>
                        </div>
                    ),
                },
                {
                    name: isZh ? '中国石油大学（华东）' : 'China University of Petroleum (East China)',
                    description: (
                        <div className={aboutStyles.eduRow}>
                            <div className={aboutStyles.eduLogo}>
                                <img src="/images/UPC.svg" alt="UPC Logo" style={{ width: '100%', height: 'auto', display: 'block' }} />
                            </div>

                            <div style={{ flex: 1 }}>
                                <div className={aboutStyles.eduHeader}>
                                    <p style={{ fontWeight: '600', margin: '0', fontSize: '1.1rem', color: 'var(--neutral-on-background-strong)' }}>
                                        {isZh ? '地理信息科学 理学学士' : 'Bachelor of Science in Geographic Information Science'}
                                    </p>
                                    <span style={{ fontSize: '1rem', color: 'var(--neutral-on-background-medium)', whiteSpace: 'nowrap' }}>
                                        2020 - 2024
                                    </span>
                                </div>

                                <p style={{ margin: '0 16px 16px 0', fontSize: '1rem', opacity: 0.9, lineHeight: '1.5', }}>
                                    {isZh
                                        ? <>建立了扎实的空间分析、遥感和地理计算基础。荣获<strong>校级优秀毕业生</strong>荣誉。</>
                                        : <>Built a strong foundation in spatial analysis, remote sensing, and geocomputation. Graduated with the honor of <strong>University-Level Outstanding Graduate</strong>.</>}
                                </p>
                            </div>
                        </div>
                    ),
                },
                {
                    name: isZh ? '萨尔茨堡大学' : 'University of Salzburg',
                    description: (
                        <div className={aboutStyles.eduRow}>

                            <div className={aboutStyles.eduLogo}>
                                <img src="/images/PLUS.png" alt="PLUS Logo" style={{ width: '100%', height: 'auto', display: 'block' }} />
                            </div>

                            <div style={{ flex: 1 }}>
                                <div className={aboutStyles.eduHeader}>
                                    <p style={{ fontWeight: '600', margin: '0', fontSize: '1.1rem', color: 'var(--neutral-on-background-strong)' }}>
                                        {isZh ? '中奥欧暑期学校交换' : 'Chinese Austrian EU Summer School Exchange'}
                                    </p>
                                    <span style={{ fontSize: '1rem', color: 'var(--neutral-on-background-medium)', whiteSpace: 'nowrap' }}>
                                        {isZh ? '2022' : '2022'}
                                    </span>
                                </div>

                                <p style={{ margin: '0 16px 16px 0', fontSize: '1rem', opacity: 0.9, lineHeight: '1.5', }}>
                                    {isZh
                                        ? '由萨尔茨堡大学举办的中奥短期学术课程，聚焦 AI 与中欧关系等全球议题，拓宽了国际视野与跨文化交流能力。'
                                        : 'A short-term academic program hosted by Paris Lodron Universität Salzburg, focusing on AI and global issues, broadening international perspectives and cross-cultural communication skills.'}
                                </p>
                            </div>
                        </div>
                    ),
                }
            ]
        },

        languages: {
            display: true,
            title: isZh ? '语言能力' : 'Languages',
            items: [
                { name: isZh ? '中文' : 'Chinese', level: isZh ? '母语' : 'Native' },
                { name: isZh ? '英语' : 'English', level: 'C1' },
                { name: isZh ? '德语' : 'German', level: 'B1' }
            ]
        },

        technical: {
            display: true, 
            title: isZh ? '专业技能' : 'Technical Skills',
            skills: [
                {
                    title: 'C / C++',
                    description: <>{isZh 
                        ? '主要用于算法竞赛，对数论与图论算法有深入的掌握和实践经验。' 
                        : 'Primarily used for algorithm competitions. Strong understanding of number theory and graph theory.'}</>,
                    images: []
                },
                {
                    title: 'Python',
                    description: <>{isZh 
                        ? '熟练掌握 Python，具有使用 Flask 进行 Web 开发以及数据科学应用的经验。' 
                        : 'Proficient in Python with experience in Flask for web development and data science applications.'}</>,
                    images: []
                },
                {
                    title: 'JavaScript & Web Dev',
                    description: <>{isZh 
                        ? '熟练运用 JavaScript、HTML、CSS，以及 React 和 Next.js 等框架开发动态网页。' 
                        : 'Skilled in JavaScript, HTML, CSS, and frameworks like Next.js and React, for creating dynamic web applications.'}</>,
                    images: []
                },
                {
                    title: 'SQL',
                    description: <>{isZh 
                        ? '熟练使用 SQL 进行高效的数据库管理、查询优化与数据处理。' 
                        : 'Adept at using SQL for database management and data manipulation.'}</>,
                    images: []
                },
                {
                    title: 'ArcGIS',
                    description: <>{isZh 
                        ? '熟练使用 ArcGIS，可进行复杂的地理空间数据分析与专业地图绘制。' 
                        : 'Proficient in ArcGIS for complex spatial data analysis and professional map creation.'}</>,
                    images: []
                },
                {
                    title: 'Adobe Creative Suite (PS, PR, AI)',
                    description: <>{isZh 
                        ? '熟练使用 Photoshop、Premiere 和 Illustrator 进行高品质的数据可视化设计与多媒体创作。' 
                        : 'Proficient in Adobe software for high-quality data visualization and multimedia creation.'}</>,
                    images: []
                },
                {
                    title: 'Git & GitHub',
                    description: <>{isZh 
                        ? '熟悉基于 Git 和 GitHub 的团队协同开发流程。' 
                        : 'Proficient in version control using Git and GitHub for collaborative software development.'}</>,
                    images: []
                },
                {
                    title: isZh ? 'Java & Android 开发' : 'Java & Android Development',
                    description: <>{isZh 
                        ? '了解 Java 面向对象编程，具备基础的 Android 应用开发能力，能够使用 Android Studio 完成常规的 UI 界面构建与功能实现。' 
                        : 'Familiar with Java object-oriented programming and basic Android app development. Able to use Android Studio for standard UI construction and feature implementation.'}</>,
                    images: []
                },
                {
                    title: 'MATLAB',
                    description: <>{isZh 
                        ? '能够使用 MATLAB 进行基础的数据处理、科学计算与算法验证。' 
                        : 'Capable of basic data processing and scientific computation using MATLAB.'}</>,
                    images: []
                }
            ]
        }
    }

    const blog = {
        label: t("blog.label"),
        title: t("blog.title"),
        description: t("blog.description", { name: person.name })
        // Create new blog posts by adding a new .mdx file to app/blog/posts
        // All posts will be listed on the /blog route
    }

    const work = {
        label: t("work.label"),
        title: isZh ? `${person.name} 的项目` : `${person.name}'s Projects`,
        description: t("work.description", { name: person.name })
        // Create new project pages by adding a new .mdx file to app/blog/posts
        // All projects will be listed on the /home and /work routes
    }

    const gallery = {
        label: t("gallery.label"),
        title: isZh ? `${person.name} 的足迹` : `${person.name}'s Footprints`,
        description: t("gallery.description"),
    }
    return {
        person,
        social,
        newsletter,
        home,
        about,
        blog,
        work,
        gallery
    }
};

export { createI18nContent };
