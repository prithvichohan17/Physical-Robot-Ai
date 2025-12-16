// @ts-check

/** @type {import('@docusaurus/plugin-content-docs').SidebarsConfig} */
const sidebars = {
  tutorialSidebar: [
    'intro',
    {
      type: 'category',
      label: 'Chapters',
      items: [
        'ch1-introduction/index',
        'ch2-core-concepts/index',
        'ch3-hardware-fundamentals/index',
        'ch4-sensors-perception/index',
        'ch5-actuators-control/index',
        'ch6-navigation-locomotion/index',
        'ch7-manipulation-grasping/index',
        'ch8-applications-use-cases/index',
        'ch9-safety-ethics/index',
        'ch10-future-conclusions/index',
      ],
    },
  ],
};

export default sidebars;