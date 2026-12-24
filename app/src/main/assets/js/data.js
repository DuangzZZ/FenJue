const TrainingParts = [
    {
        id: 'chest',
        title: '胸部训练',
        icon: 'chest',
        sections: [
            {
                id: 'warm',
                title: '专项热身',
                actions: [
                    {name: '泡沫轴胸廓松解', video: 'videos/chest_warm_1.mp4'},
                    {name: '弹力带前后拉', video: 'videos/chest_warm_2.mp4'},
                    {name: '折刀俯卧撑', video: 'videos/chest_warm_3.mp4'}
                ]
            },
            {
                id: 'train',
                title: '正式训练',
                actions: [
                    {name: '飞鸟机夹下胸', video: 'videos/chest_train_1.mp4'},
                    {name: '双杠臂屈伸', video: 'videos/chest_train_2.mp4'},
                    {name: '上斜史密斯推胸', video: 'videos/chest_train_3.mp4'},
                    {name: '坐姿上斜器械推胸', video: 'videos/chest_train_4.mp4'},
                    {name: '坐姿器械推胸（下胸）', video: 'videos/chest_train_5.mp4'},
                    {name: '蝴蝶机夹胸', video: 'videos/chest_train_6.mp4'}
                ]
            },
            {
                id: 'stretch',
                title: '练后拉伸',
                actions: [
                    {name: '靠墙胸肌对抗拉伸', video: 'videos/chest_stretch_1.mp4'},
                    {name: '顶肘胸背联合拉伸', video: 'videos/chest_stretch_2.mp4'},
                    {name: '过头肱三头肌拉伸', video: 'videos/chest_stretch_3.mp4'}
                ]
            }
        ]
    },
    {
        id: 'back',
        title: '背部训练',
        icon: 'back',
        sections: [
            {
                id: 'warm',
                title: '专项热身',
                actions: [
                    {name: '泡沫轴中下背松解', video: 'videos/back_warm_1.mp4'},
                    {name: '弹力带肩胛回缩', video: 'videos/back_warm_2.mp4'},
                    {name: '跪姿前锯肌激活', video: 'videos/back_warm_3.mp4'}
                ]
            },
            {
                id: 'train',
                title: '正式训练',
                actions: [
                    {name: '反手高位下拉', video: 'videos/back_train_1.mp4'},
                    {name: '窄握绳索划船', video: 'videos/back_train_2.mp4'},
                    {name: '中握距高位下拉', video: 'videos/back_train_3.mp4'},
                    {name: '坐姿开肘划船', video: 'videos/back_train_4.mp4'},
                    {name: '龙门架直臂下压', video: 'videos/back_train_5.mp4'}
                ]
            },
            {
                id: 'stretch',
                title: '练后拉伸',
                actions: [
                    {name: '靠墙顶肘背阔肌拉伸', video: 'videos/back_stretch_1.mp4'},
                    {name: '海豹式菱形肌拉伸', video: 'videos/back_stretch_2.mp4'},
                    {name: '肱二头肌墙面拉伸', video: 'videos/back_stretch_3.mp4'}
                ]
            }
        ]
    },
    {
        id: 'leg',
        title: '腿部训练',
        icon: 'leg',
        sections: [
            {
                id: 'warm',
                title: '专项热身',
                actions: [
                    {name: '青蛙趴髋部激活', video: 'videos/leg_warm_1.mp4'},
                    {name: '伟大伸展', video: 'videos/leg_warm_2.mp4'},
                    {name: '自重深蹲激活', video: 'videos/leg_warm_3.mp4'}
                ]
            },
            {
                id: 'train',
                title: '正式训练',
                actions: [
                    {name: '仰卧器械髋内收', video: 'videos/leg_train_1.mp4'},
                    {name: '哑铃单腿硬拉', video: 'videos/leg_train_2.mp4'},
                    {name: '哑铃后撤弓步蹲', video: 'videos/leg_train_3.mp4'},
                    {name: '负重旋转弓步蹲', video: 'videos/leg_train_4.mp4'},
                    {name: '站姿提踵', video: 'videos/leg_train_5.mp4'}
                ]
            },
            {
                id: 'stretch',
                title: '练后拉伸',
                actions: [
                    {name: '站姿股四头肌拉伸', video: 'videos/leg_stretch_1.mp4'},
                    {name: '坐姿腘绳肌拉伸', video: 'videos/leg_stretch_2.mp4'},
                    {name: '侧弓步内收肌拉伸', video: 'videos/leg_stretch_3.mp4'}
                ]
            }
        ]
    },
    {
        id: 'shoulder',
        title: '肩部训练',
        icon: 'shoulder',
        sections: [
            {
                id: 'warm',
                title: '专项热身',
                actions: [
                    {name: '泡沫轴Y字上抬', video: 'videos/shoulder_warm_1.mp4'},
                    {name: '仰卧肩外旋推举', video: 'videos/shoulder_warm_2.mp4'},
                    {name: '招财猫环绕', video: 'videos/shoulder_warm_3.mp4'}
                ]
            },
            {
                id: 'train',
                title: '正式训练',
                actions: [
                    {name: '正反手哑铃侧平举', video: 'videos/shoulder_train_1.mp4'},
                    {name: '坐姿史密斯推肩', video: 'videos/shoulder_train_2.mp4'},
                    {name: '坐姿绳索面拉', video: 'videos/shoulder_train_3.mp4'},
                    {name: '杠铃片前平举', video: 'videos/shoulder_train_4.mp4'}
                ]
            },
            {
                id: 'stretch',
                title: '练后拉伸',
                actions: [
                    {name: '横臂肩前束拉伸', video: 'videos/shoulder_stretch_1.mp4'},
                    {name: '三角肌后束内收拉伸', video: 'videos/shoulder_stretch_2.mp4'},
                    {name: '斜方肌侧拉伸', video: 'videos/shoulder_stretch_3.mp4'}
                ]
            }
        ]
    },
    {
        id: 'arm',
        title: '手臂训练',
        icon: 'arm',
        sections: [
            {
                id: 'warm',
                title: '专项热身',
                actions: [
                    {name: '轻重量单臂绳索臂屈伸', video: 'videos/arm_warm_1.mp4'},
                    {name: '轻重量哑铃垂式弯举', video: 'videos/arm_warm_2.mp4'},
                    {name: '腕关节环绕', video: 'videos/arm_warm_3.mp4'}
                ]
            },
            {
                id: 'train',
                title: '正式训练',
                actions: [
                    {name: '单臂绳索臂屈伸', video: 'videos/arm_train_1.mp4'},
                    {name: '仰卧杠铃臂屈伸', video: 'videos/arm_train_2.mp4'},
                    {name: '直杆绳索下压', video: 'videos/arm_train_3.mp4'},
                    {name: '高位绳索锤式弯举', video: 'videos/arm_train_4.mp4'},
                    {name: '俯卧杠铃弯举', video: 'videos/arm_train_5.mp4'},
                    {name: '坐姿绳索弯举', video: 'videos/arm_train_6.mp4'}
                ]
            },
            {
                id: 'stretch',
                title: '练后拉伸',
                actions: [
                    {name: '靠墙肱二头肌拉伸', video: 'videos/arm_stretch_1.mp4'},
                    {name: '过头三头肌拉伸', video: 'videos/arm_stretch_2.mp4'},
                    {name: '前臂腕屈拉伸', video: 'videos/arm_stretch_3.mp4'}
                ]
            }
        ]
    }
];
