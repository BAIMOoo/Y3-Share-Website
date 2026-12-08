import clsx from 'clsx';
import Heading from '@theme/Heading';
import styles from './styles.module.css';

const FeatureList = [
  {
    title: 'Y3 编辑器开发笔记',
    Svg: require('@site/static/img/undraw_docusaurus_mountain.svg').default,
    description: (
      <>
        整理 Y3 编辑器日常开发中的 UI 同步、补间动画、随机地形、线上问题定位与自定义脚本实践。
      </>
    ),
  },
  {
    title: 'AI 辅助开发指南',
    Svg: require('@site/static/img/undraw_docusaurus_tree.svg').default,
    description: (
      <>
        记录主流编程 Agent、模型配置与 MCP 工具接入 Y3 工程的环境搭建与使用笔记。
      </>
    ),
  },
  {
    title: '服务端部署教程',
    Svg: require('@site/static/img/undraw_docusaurus_react.svg').default,
    description: (
      <>
        收录 Y3 TCP 与 WebSocket 服务端部署、数据库基础概念及联调示例文档。
      </>
    ),
  },
];

function Feature({Svg, title, description}) {
  return (
    <div className={clsx('col col--4')}>
      <div className="text--center">
        <Svg className={styles.featureSvg} role="img" />
      </div>
      <div className="text--center padding-horiz--md">
        <Heading as="h3">{title}</Heading>
        <p>{description}</p>
      </div>
    </div>
  );
}

export default function HomepageFeatures() {
  return (
    <section className={styles.features}>
      <div className="container">
        <div className="row">
          {FeatureList.map((props, idx) => (
            <Feature key={idx} {...props} />
          ))}
        </div>
      </div>
    </section>
  );
}
