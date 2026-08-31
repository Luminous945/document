export default {

    title: "文档",

    base: "/document/",

    themeConfig: {

        editLink: {
            pattern: "https://github.com/Luminous945/document/edit/main/docs/:path",
            text: "在 GitHub 上编辑此页",
        },

        nav: [
            { text: "首页", link: "/" },
        ],

        sidebar: {
            "/": [
                {
                    text: "QCustomPlot 教程",
                    items: [
                        { text: "快速上手", link: "/" },
                    ],
                },
            ],
        },

        lastUpdated: {
            text: "最后更新于",
        },

    }
   
}