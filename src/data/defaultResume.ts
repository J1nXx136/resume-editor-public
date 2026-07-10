import type { ResumeDocument } from "../types/resume";

export const defaultResume: ResumeDocument = {
  profile: {
    name: "李明",
    phone: "138 0000 0000",
    email: "li.ming@example.com",
    location: "上海市",
    hometown: "江苏省",
    homepage: "https://example.com",
    graduationLabel: "应届毕业生"
  },
  sections: [
    {
      id: "education", type: "education", title: "教育经历", visible: true,
      entries: [
        { id: "edu-1", school: "示例大学", major: "计算机科学与技术", degree: "本科", date: "2020.09 - 2024.06", details: ["主修课程：数据结构、算法设计、软件工程、数据库系统"] }
      ]
    },
    {
      id: "internship", type: "internship", title: "实习经历", visible: true,
      entries: [
        { id: "intern-1", organization: "示例科技有限公司", role: "软件开发实习生", date: "2023.07 - 2023.10", description: "参与业务功能开发与测试，协作完成需求分析、接口联调和上线支持。" }
      ]
    },
    {
      id: "projects", type: "projects", title: "项目经历", visible: true,
      entries: [
        { id: "project-1", name: "任务协作平台", role: "全栈开发", date: "2023.03 - 2023.06", techStack: "React, TypeScript, Node.js, PostgreSQL", bullets: ["设计并实现任务创建、分配、进度追踪与通知功能。", "通过接口缓存和分页查询改善列表页面响应速度。"] },
        { id: "project-2", name: "数据分析仪表盘", role: "前端开发", date: "2022.10 - 2022.12", techStack: "React, ECharts", bullets: ["将多维业务数据组织为可筛选的图表与指标视图。"] }
      ]
    },
    {
      id: "skills", type: "skills", title: "专业技能", visible: true,
      entries: [
        { id: "skill-1", text: "熟悉 **TypeScript、React、Node.js**，掌握常见 Web 应用开发流程。" },
        { id: "skill-2", text: "熟悉 **Git、SQL、Linux**，具备团队协作与问题排查能力。" }
      ]
    },
    {
      id: "summary", type: "summary", title: "个人总结", visible: true,
      entries: [
        { id: "summary-1", text: "具备良好的学习能力和沟通意识，重视代码质量与持续改进。" }
      ]
    }
  ],
  styles: {
    page: { widthMm: 210, heightMm: 297, marginTopMm: 16, marginRightMm: 14.5, marginBottomMm: 11, marginLeftMm: 14.5, scale: 1 },
    fonts: { chinese: "SimSun", latin: "Arial", nameSizePt: 12.5, contactSizePt: 8, bodySizePt: 8, lineHeight: 1.36 },
    portrait: { visible: false, src: "/assets/portrait.png", widthMm: 24, heightMm: 32, xMm: 168, yMm: 12, zoom: 1, objectXPercent: 50, objectYPercent: 50 },
    header: { nameLetterSpacingEm: 0.35, contactGapMm: 2.1, labelOffsetMm: 2.2 },
    heading: { barHeightMm: 7.3, barColor: "#eeeeee", accentWidthMm: 2.8, accentHeightMm: 7.3, fontSizePt: 9, marginBeforeMm: 4, marginAfterMm: 2.3 },
    entry: { titleSizePt: 8.3, bodySizePt: 8, dateColumnMm: 36, dateRightMm: 0, gapMm: 1.5 },
    list: { bullet: "•", indentMm: 4, textGapMm: 2, rowGapMm: 0.8 },
    sectionOverrides: { projects: { entry: { gapMm: 0.9 }, list: { rowGapMm: 0.7 } } }
  }
};

export function createDefaultResume(): ResumeDocument {
  return structuredClone(defaultResume);
}
