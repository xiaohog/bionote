import { GetStaticProps } from "next"
import { loadCatalog } from "../i18n"
import { Trans } from "@lingui/macro";
import { Layout } from "../components/Layout";
import { ResumeExportToolbar } from "../components/ResumeExportToolbar";
import Image from "next/image";
import { imageSrc } from "../utils/image";
import { useRef } from "react"
import { useRouter } from "next/router"


export const getStaticProps: GetStaticProps = async (ctx) => {
    const translation = await loadCatalog(ctx.locale!)
    return {
        props: {
            translation,
        },
    }
}

export default function Resume() {
    const pageRef = useRef<HTMLDivElement>(null)
    const { locale } = useRouter()
    return (
        <Layout>
            <div className="w-full max-w-[794px] mx-auto">
                <ResumeExportToolbar pageRef={pageRef} />
                <div
                    ref={pageRef}
                    data-resume-page
                    className="w-full max-w-[794px] bg-white shadow-md resume__center--main"
                >
                <Image
                    className="resume__img--photo"
                    src={imageSrc('photoImage')}
                    alt="resume photo"
                />
                <header className="bg-resume-blue h-[120px] w-full flex items-center px-14">
                    <h1 className={`text-white text-[28px] font-semibold ${locale === "zh" ? "tracking-[0.3em]" : "tracking-[0.06em]"}`}>
                        <Trans>Personal Resume</Trans>
                    </h1>
                </header>
                <header className="px-14 pt-6 pb-4">
                    <h2 className="text-[26px] font-semibold tracking-wide text-gray-900">
                        <Trans>
                            XINHONG WANG
                        </Trans>
                    </h2>
                    <p className="text-sm text-gray-600 mt-1">
                        <Trans>
                            Job Intention: Front-end Development / AI Application Development
                        </Trans>
                    </p>
                </header>

                <nav className="px-14 grid grid-cols-2 gap-x-10 gap-y-2 text-sm leading-6 pb-4 border-b border-gray-200">
                    <section className="flex items-center">
                        <Image className="resume__img--navnormal" src={imageSrc('birthdayImage')} alt="birth"/>
                        <span className="ml-2 shrink-0 text-gray-500">
                            <Trans>Birthday:</Trans>
                        </span>
                        <span className="ml-2 font-medium text-gray-900">1994.10.24</span>
                    </section>
                    <section className="flex items-center">
                        <Image className="resume__img--navnormal" src={imageSrc('addressImage')} alt="address"/>
                        <span className="ml-2 shrink-0 text-gray-500">
                            <Trans>Current Residence:</Trans>
                        </span>
                        <span className="ml-2 font-medium text-gray-900">
                            <Trans>Tianjin</Trans>
                        </span>
                    </section>
                    <section className="flex items-center">
                        <Image className="resume__img--navnormal" src={imageSrc('phoneImage')} alt="phone"/>
                        <span className="ml-2 shrink-0 text-gray-500">
                            <Trans>Phone:</Trans>
                        </span>
                        <span className="ml-2 font-medium text-gray-900">17612200673</span>
                    </section>
                    <section className="flex items-center">
                        <Image className="resume__img--navnormal" src={imageSrc('emailImage')} alt="email"/>
                        <span className="ml-2 shrink-0 text-gray-500">
                            <Trans>Email:</Trans>
                        </span>
                        <span className="ml-2 font-medium text-gray-900">2522202958@qq.com</span>
                    </section>
                    <section className="flex items-center">
                        <Image className="resume__img--navnormal" src={imageSrc('salaryImage')} alt="salary"/>
                        <span className="ml-2 shrink-0 text-gray-500">
                            <Trans>Expected Salary:</Trans>
                        </span>
                        <span className="ml-2 font-medium text-gray-900">
                            <Trans>Negotiable</Trans>
                        </span>
                    </section>
                </nav>
                <main className="px-14">
                    <article className="mb-8 break-inside-avoid page-break-inside-avoid">
                        <div className="resume__title">
                            <Trans>Educational Background</Trans>
                        </div>
                        <div className="resume__content">
                            <div className="grid grid-cols-[140px_minmax(0,1.2fr)_minmax(0,1.4fr)_150px] gap-x-6 text-sm leading-6 text-gray-800">
                                <div>2017.09-2019.06</div>
                                <div className="font-medium text-gray-900"><Trans>Nankai University</Trans></div>
                                <div><Trans>Major: Computer Technology</Trans></div>
                                <div><Trans>Education: Master&apos;s Degree</Trans></div>
                            </div>
                            <div className="grid grid-cols-[140px_minmax(0,1.2fr)_minmax(0,1.4fr)_150px] gap-x-6 text-sm leading-6 text-gray-800 mt-1.5">
                                <div>2013.09-2017.06</div>
                                <div className="font-medium text-gray-900"><Trans>Liaoning Technical University</Trans></div>
                                <div><Trans>Major: Software Engineering</Trans></div>
                                <div><Trans>Education: Bachelor&apos;s Degree</Trans></div>
                            </div>
                        </div>
                    </article>
                    <article className="mb-8 break-inside-avoid page-break-inside-avoid">
                        <div className="resume__title">
                            <Trans>Professional Skills</Trans>
                        </div>
                        <div className="resume__content text-sm leading-6 text-gray-800 space-y-1.5">
                            <div>
                                <Trans>1. Proficient in front-end frameworks and languages such as Vue, React, JavaScript, and ES6+.</Trans>
                            </div>
                            <div>
                                <Trans>2. Proficient in front-end server-side rendering frameworks such as Next.js, Remix, and Nuxt.</Trans>
                            </div>
                            <div>
                                <Trans>3. Proficient in bundling tools such as Webpack, Vite, and Rspack, and in build optimization.</Trans>
                            </div>
                            <div>
                                <Trans>4. Proficient in using tools such as Git, TAPD, and Jenkins for version control and project release.</Trans>
                            </div>
                            <div>
                                <Trans>5. Capable of Python back-end and LLM application development; familiar with Function Calling, Agent orchestration, WebSocket communication, process daemons and log monitoring; able to independently complete the architecture design and engineering implementation of AI tools.</Trans>
                            </div>
                        </div>
                    </article>
                    <article className="mb-8">
                        <div className="resume__title">
                            <Trans>Project Experience</Trans>
                        </div>
                        <div className="resume__content">
                            <div className="text-sm text-gray-500 mb-2">
                                <Trans>Note: (sorted from most recent)</Trans>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Multi-Agent Collaboration System (Team-Agent)</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>A multi-Agent framework personally led: sending a message from the Feishu mobile app drives the PC-side Agent to perform development tasks; iterated to v0.50.21 and running stably.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Design: a three-layer architecture of &quot;Master Agent + Communication Agent + Professional Agents&quot;: the Master is responsible for understanding, scheduling and task decomposition, with a built-in Agent factory that creates Agents dynamically at runtime; Comm handles screenshot feedback; professional Agents such as Dev register on demand. The Feishu long connection removes the need for public network mapping, and a daemon process plus Git tags achieve automatic rollback on crash.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Results: 50+ versions in total: LLM pooling, KV Cache-friendly prompts, Function Calling routing, file-persisted sessions, layered Memory and a three-layer safety guard; watchdog liveness probes and WS auto-reconnect ensure long-term stability. The full pipeline of sending instructions from mobile → code writing → Git commit → screenshot feedback → automatic deployment has been run through.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Tech stack: Python · DeepSeek · lark-oapi · WebSocket · Git · Process daemon</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Enterprise MCP Toolchain (SC Node MCP)</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>As one of the core developers, participated in an enterprise internal MCP (Model Context Protocol) server project, aiming to unify the enterprise R&D toolchain — code hosting, CI/CD, documentation, IM, dependency vulnerability scanning and code quality platforms — into MCP standard tools, so that AI assistants (VS Code Copilot, Claude, etc.) can directly call and execute real business operations. The project has iterated to v2.0.0, containing 9 independently versioned sub-packages, with 11,000+ lines of code.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Design: Lerna Monorepo architecture splitting 9 packages by business domain — core (MCP infrastructure and server factory abstraction layer), ado (code and workflows, 60+ tools), confluence (document management), messaging (Outlook email + Teams messages), nexus (dependency vulnerability scanning and automatic fixing), sonar (code quality analysis), ado-upload-app (embedded file upload UI), unified (unified entry aggregating multi-package tools), and shared-tests (public test utilities). The core package extracts the MCP server factory, configuration loading and Zod parameter validation logic, so sub-packages only care about business tool registration, maximizing reuse. The unified entry package aggregates the tools of all sub-packages and exposes a single MCP server externally; users install it into VS Code/VS Code Insiders with one click via stdio mode.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Results: 104 MCP tools and 103 prompt templates delivered in total, covering core R&D scenarios: Azure DevOps work items (26) / code repositories (20) / Pipelines (12) / Sprints (8) / Test Plans (9), automated PR Review (4, with AI review comments posted directly to PR code lines), Confluence documents (6), SonarQube code quality (6), Nexus IQ dependency vulnerability scanning and automatic fixing (2), email and Teams messages (2), workspace context management (4), etc. Workspace context uses local JSON files to auto-fill project/team/repo namespaces, avoiding repeated parameter passing on each call and significantly improving the multi-step task efficiency of AI assistants.</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Tech stack: Node.js · TypeScript · Lerna Monorepo · @modelcontextprotocol/sdk · zod · axios · Vitest</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Webkit Component Library Development</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Responsible for maintaining and developing the base component library of the Standard Chartered Group service bench public service platform, developing Web Component components based on the Lit framework, serving the entire group&apos;s plugin team. Unified the group&apos;s front-end UI standards and interaction experience, improving cross-business-line component reuse.</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>AI Comic Canvas</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>A comic creation application based on the Konva framework, providing users with an intuitive and easy-to-use visual editing interface. Core features: free rotation/drag layout of comic characters and scenes, multi-layer management of the comic material library, real-time preview, PNG export and operation history forward/backward. It lets users fully unleash their creativity to create personalized comics, bringing a brand-new low-barrier comic creation experience.</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Workflow Project (coze-flow-test)</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>A large-model workflow orchestration PC project, tech stack Vite + Vue3 + TS + Sass + Vue-Flow + Mitt + Element Plus. Reproduces the core workflow orchestration nodes of the Coze official website (large model nodes, knowledge base nodes, text nodes, etc.); the tech stack differs from the official Coze one (the official site uses React + Semi Design + React Flow). Open-sourced: https://github.com/wxh4321/coze-flow-test ; Online preview: https://wxh4321.github.io/coze-flow-test/#/work_flow</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Investment Master Backend Management System</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>The internal backend management system of Kyushu Securities, tech stack Umi + React + Antd + TS + Dva. Responsible for pushing article content to the &apos;Investment Master&apos; App, configuring banner images and landing pages, and implementing dynamic permission assignment and the company&apos;s large-screen data visualization dashboard. Connected the data pipeline with the App side, supporting efficient distribution of articles and marketing slots for operations.</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Anxin Sign E-contract Signing System</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Web PC + App embedded H5, tech stack Webpack + React + Antd + Antd Mobile. Solves the pain point of the cumbersome contract signing process between the company and its customers: the back office initiates a contract → SMS reaches the user → the user visits the H5 link to sign online → data is returned and archived, compatible with both PC and mobile. After its smooth launch it was recognized by the product and business sides, significantly reducing the labor and time cost of contract signing.</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Hybrid APP and H5 Development</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Led the H5 page development and maintenance of multiple financial Apps: Yinglibao App (HangSeng Light multi-platform publishing), Aitougu App and JRJ App (Vue3 + Vite + Vant), and Investment Master App (Vue2 + Webpack + Vant). Covered the display and interaction of business scenarios such as funds, stocks and financial news, deeply integrated with native App capabilities.</Trans>
                                </div>
                            </div>
                            <div className="resume__pro--item">
                                <div className="resume__pro--title">
                                    <Trans>Mini Program Development</Trans>
                                </div>
                                <div className="resume__pro--content">
                                    <Trans>Kyushu Securities&apos; internal financial-report WeChat official account, the Aitougu Mini Program and the JRJ Mini Program (all based on Uniapp multi-platform publishing). The Aitougu Mini Program focused on integrating the WeChat Pay module, realizing the implementation of fund/stock/financial-news businesses in the Mini Program ecosystem.</Trans>
                                </div>
                            </div>
                        </div>
                    </article>
                    <article className="mb-8">
                        <div className="resume__title">
                            <Trans>Work and Internship Experience</Trans>
                        </div>
                        <div className="resume__content">
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        <Trans>
                                            2025.03 - Present
                                        </Trans>
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>Standard Chartered Global Business Services Co., Ltd.</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Responsible for the development of the Service Bench public platform component library and basic project maintenance, developing Web Component components based on the Lit framework, serving the entire group&apos;s Plugin team; meanwhile, as one of the core developers, participated in the enterprise MCP toolchain project (SC Node MCP, see the &apos;Project Experience&apos; section).</Trans>
                                </div>
                            </div>
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        2023.12 - 2025.02
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>Shenzhen New Land Securities Investment Consulting Co., Ltd.</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Responsible for the development and maintenance of the company&apos;s fund department Yinglibao App (Vue, React), and participated in the development of JRJ AI department related businesses.</Trans>
                                </div>
                            </div>
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        2021.10 - 2023.11
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>Kyushu Securities Co., Ltd.</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Responsible for the development and maintenance of the company&apos;s Investment Master related front-end projects, PC project (React) template building, backend project (NestJS) framework building, and Uniapp Mini Program development.</Trans>
                                </div>
                            </div>
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        2020.10 - 2021.09
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>China Electronics Technology Group 15th Research Institute</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Mainly used the React and Vue frameworks, connected with the company&apos;s military-industrial projects, and developed EChart visualization views and PC/mobile web pages.</Trans>
                                </div>
                            </div>
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        2019.07 - 2020.09
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>Tianjin Shiqiao International Logistics Co., Ltd.</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Used the React framework, connected with the React Native development of the company&apos;s fuel card/fuel station Android and iOS apps, and was responsible for H5 and PC business function implementation.</Trans>
                                </div>
                            </div>
                            <div className="resume__exper--item">
                                <div className="resume__exper--title text-sm">
                                    <span className="w-[150px] shrink-0 text-gray-500">
                                        2018.07 - 2018.12
                                    </span>
                                    <span className="font-medium text-gray-900">
                                        <Trans>Tencent Computer Systems Co., Ltd. (Internship)</Trans>
                                    </span>
                                </div>
                                <div className="resume__exper--content text-sm leading-6">
                                    <Trans>Designed and implemented a JavaScript obfuscation system, distinguished malicious sliding trajectories and automaton malicious logins based on machine learning, and developed H5 and PC features using React.</Trans>
                                </div>
                            </div>
                        </div>
                    </article>
                    {/* zh 打印时奖项荣誉起新页：zh 内容量使末页只剩兴趣爱好一行+蓝条（蓝条吊页顶+大留白），
                        推奖项过去后末页 = 奖项+兴趣+蓝条，与 en 末页结构（Honors→自评→Interests→蓝条）对齐；
                        en 分页点天然均衡，不加此规则。改简历内容后若 zh 分页点变化需重新评估 */}
                    <article className={`mb-8 break-inside-avoid page-break-inside-avoid ${locale === "zh" ? "print:break-before-page" : ""}`}>
                        <div className="resume__title">
                            <Trans>Honors and Awards</Trans>
                        </div>
                        <div className="resume__content">
                            <div className="grid grid-cols-[100px_1fr] gap-x-6 text-sm leading-6 text-gray-800">
                                <div>2017.05</div>
                                <div><Trans>Intermediate Software Designer Certificate</Trans></div>
                            </div>
                            <div className="grid grid-cols-[100px_1fr] gap-x-6 text-sm leading-6 text-gray-800 mt-1.5">
                                <div>2017.09</div>
                                <div><Trans>Third Prize of the Beijing-Tianjin-Hebei Graduate Information Security Competition</Trans></div>
                            </div>
                        </div>
                    </article>
                    <article className="mb-8 break-inside-avoid page-break-inside-avoid">
                        <div className="resume__title">
                            <Trans>Self Evaluation</Trans>
                        </div>
                        <div className="resume__content text-sm leading-6 text-gray-800">
                            <Trans>Front-end engineering experience across finance, securities and internet industries, with the ability to build a front-end engineering system and component libraries from 0 to 1. In recent years, actively exploring the AI Agent direction, independently designed and implemented a multi-Agent collaboration system, with practical experience in productizing and engineeringizing LLM capabilities. I maintain strong curiosity about new technologies, am good at turning cutting-edge technologies into implementable engineering solutions, have strong stress resistance, and love teamwork.</Trans>
                        </div>
                    </article>
                    <article className="mb-8 break-inside-avoid page-break-inside-avoid">
                        <div className="resume__title">
                            <Trans>Interests</Trans>
                        </div>
                        <div className="resume__content text-sm leading-6 text-gray-800">
                            <Trans>Climbing mountains, running, swimming</Trans>
                        </div>
                    </article>
                </main>
                <footer className="resume__footer--screen bg-resume-blue h-[120px]"></footer>
                </div>
            </div>
        </Layout>

    )
}
