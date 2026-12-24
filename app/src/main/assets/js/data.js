const TrainingModules = [
    {
        id: 'warmup',
        title: '全身热身',
        desc: '训练前通用激活流程',
        icon: '🔥',
        list: [
            {
                name: '泡沫轴全身松解',
                sets: '每个部位20-30秒 × 2组',
                tips: '从上背、中下背、大圆肌到大腿前侧、臀部、小腿，重点按压酸痛点，不直接滚压腰椎和膝盖骨',
                video: '../assets/videos/warmup_foam_roller.mp4'
            },
            {
                name: '颈屈肌激活',
                sets: '15次 × 2组',
                tips: '坐立收下巴，后脑向后对抗发力，建立头颈中立位，避免训练时颈部代偿',
                video: '../assets/videos/warmup_neck_flexor.mp4'
            },
            {
                name: '四足支撑呼吸',
                sets: '8次呼吸 × 2组',
                tips: '四足跪姿，吸气撑开胸廓与肩胛骨，呼气核心收紧，建立腹内压与肩胛稳定',
                video: '../assets/videos/warmup_breathing.mp4'
            },
            {
                name: '弹力带肩环绕',
                sets: '前后各10圈 × 2组',
                tips: '双手握弹力带，直臂前后绕肩，全程保持张力不松，打开肩袖活动度',
                video: '../assets/videos/warmup_band_circle.mp4'
            }
        ]
    },
    {
        id: 'chest',
        title: '胸部训练',
        desc: '下胸外延+上胸立体塑造',
        icon: '💪',
        list: [
            {
                name: '飞鸟机夹下胸',
                sets: '4组 × 12-15次 | 组休60秒',
                tips: '身体微前倾挺胸，把手对齐下胸位置，全程感受胸外延的拉扯与收紧；顶峰收缩停留1秒，回放保持肌肉张力不卸力',
                video: '../assets/videos/chest_fly.mp4'
            },
            {
                name: '双杠臂屈伸',
                sets: '4组 × 10-12次 | 组休90秒',
                tips: '身体重心前倾、屈髋挺胸，下落充分拉伸下胸，撑起时由下胸与胸外延主导发力；自重困难可用绳索夹胸替代',
                video: '../assets/videos/chest_dips.mp4'
            },
            {
                name: '上斜史密斯推胸',
                sets: '4组 × 10-12次 | 组休90秒',
                tips: '凳面角度≤30°，全握杠铃，手肘自然打开，腰背贴紧凳面收肋骨；杠铃下落至锁骨正下方，推起不锁死肘关节',
                video: '../assets/videos/chest_incline_smith.mp4'
            },
            {
                name: '坐姿上斜器械推胸',
                sets: '4组 × 10-12次 | 组休90秒',
                tips: '挺胸收肋骨，吸气扩张胸腔预发力，推起吐气顶峰停顿，充分拉长上胸肌纤维',
                video: '../assets/videos/chest_incline_machine.mp4'
            },
            {
                name: '坐姿器械推胸（下胸专项）',
                sets: '4组 × 10-12次 | 组休60秒',
                tips: '靠背调低角度，腰背贴紧打开胸廓，顶峰停顿收紧下胸轮廓，强化胸外延线条',
                video: '../assets/videos/chest_machine.mp4'
            },
            {
                name: '蝴蝶机夹胸',
                sets: '4组 × 12-15次 | 组休60秒',
                tips: '把手对齐胸中部，手肘微屈抬高，夹胸想象环抱物体，顶峰收紧胸肌，不向前送肩代偿',
                video: '../assets/videos/chest_butterfly.mp4'
            }
        ]
    },
    {
        id: 'back',
        title: '背部训练',
        desc: '背阔厚度+上背细节雕刻',
        icon: '🦴',
        list: [
            {
                name: '反手高位下拉',
                sets: '4组 × 8-12次 | 组休90秒',
                tips: '握距同肩宽半握，先沉肩胛再拉杆，肘部贴身体，拉至下巴高度；回放控制速度不耸肩，全程保持背阔肌张力',
                video: '../assets/videos/back_pulldown_supinated.mp4'
            },
            {
                name: '窄握绳索划船',
                sets: '4组 × 8-12次 | 组休90秒',
                tips: '脚蹬踏板身体微前倾，绳索拉至小腹，肩后伸主导发力，顶峰收缩挤压背部，不后仰借力',
                video: '../assets/videos/back_row_cable.mp4'
            },
            {
                name: '中握距高位下拉',
                sets: '4组 × 12次 | 组休60秒',
                tips: '握距略宽于肩，下拉至嘴部高度，感受肩胛上下回旋，上放留1/3行程不完全放松',
                video: '../assets/videos/back_pulldown_mid.mp4'
            },
            {
                name: '坐姿开肘划船',
                sets: '4组 × 12次 | 组休60秒',
                tips: '手肘外展齐肩高，拉至胸口，收缩中下斜方与菱形肌，身体保持稳定不晃动',
                video: '../assets/videos/back_row_open_elbow.mp4'
            },
            {
                name: '龙门架直臂下压',
                sets: '3组 × 15次 | 组休60秒',
                tips: '滑轮齐头顶，手臂微屈固定角度，屈髋配合发力，回放充分拉伸背阔肌，全程不卸力',
                video: '../assets/videos/back_straight_arm_pushdown.mp4'
            }
        ]
    },
    {
        id: 'leg',
        title: '腿部训练',
        desc: '全下肢链均衡强化',
        icon: '🦵',
        list: [
            {
                name: '仰卧器械髋内收',
                sets: '4组 × 12-15次 | 组休60秒',
                tips: '背靠紧靠背，双脚踩实挡板，大腿内侧发力往中间夹合，顶峰停顿1秒，回放缓慢打开',
                video: '../assets/videos/leg_hip_adductor.mp4'
            },
            {
                name: '哑铃单腿硬拉',
                sets: '4组 × 10次/侧 | 组休90秒',
                tips: '支撑腿微屈膝，主动屈髋前倾，后腿向后延伸，骨盆始终朝向地面，感受腘绳肌拉伸',
                video: '../assets/videos/leg_single_leg_deadlift.mp4'
            },
            {
                name: '哑铃后撤弓步蹲',
                sets: '4组 × 12次/侧 | 组休90秒',
                tips: '向后撤步下蹲至前腿大腿平行地面，重心落在前腿脚跟，起身靠前腿发力站起',
                video: '../assets/videos/leg_reverse_lunge.mp4'
            },
            {
                name: '负重旋转弓步蹲',
                sets: '3组 × 10次/侧 | 组休90秒',
                tips: '弓步基础上向支撑腿一侧转体，激活髋旋转与核心稳定，全程收紧腰腹',
                video: '../assets/videos/leg_rotational_lunge.mp4'
            },
            {
                name: '站姿提踵',
                sets: '4组 × 20次 | 组休60秒',
                tips: '前脚掌踩实台阶，顶峰收缩停顿1秒，离心缓慢下放至最低处，充分拉伸小腿肌群',
                video: '../assets/videos/leg_calf_raise.mp4'
            }
        ]
    },
    {
        id: 'shoulder',
        title: '肩部训练',
        desc: '3D肩型全方位打造',
        icon: '🏋️',
        list: [
            {
                name: '正反手哑铃侧平举',
                sets: '4组 × 12-15次 | 组休60秒',
                tips: '反手位侧重中前束，正手位侧重中后束；身体微前倾，手臂向远处抬至肩高，顶峰停顿',
                video: '../assets/videos/shoulder_lateral_raise.mp4'
            },
            {
                name: '坐姿史密斯推肩',
                sets: '4组 × 8-10次 | 组休90秒',
                tips: '腰背贴紧靠背，手腕保持中立位，杠铃下放至鼻头高度即可，推起不锁死肘关节',
                video: '../assets/videos/shoulder_smith_press.mp4'
            },
            {
                name: '坐姿绳索面拉',
                sets: '4组 × 15次 | 组休60秒',
                tips: '脚蹬支撑稳定骨盆，绳索拉向额头上方，手肘向外展开，收住肋骨核心，回放保持张力',
                video: '../assets/videos/shoulder_face_pull.mp4'
            },
            {
                name: '杠铃片前平举',
                sets: '3组 × 12次 | 组休60秒',
                tips: '对握杠铃片，手臂从前方抬起至肩高，身体稳定不晃动，专注三角肌前束发力',
                video: '../assets/videos/shoulder_front_raise.mp4'
            }
        ]
    },
    {
        id: 'arm',
        title: '手臂训练',
        desc: '二头三头分离度强化',
        icon: '✊',
        list: [
            {
                name: '单臂绳索臂屈伸',
                sets: '4组 × 10-15次/侧 | 组休60秒',
                tips: '身体微前倾沉肩，大臂固定后移，手腕保持尺偏，伸直时顶峰收缩，强化三头外侧头',
                video: '../assets/videos/arm_tricep_rope_single.mp4'
            },
            {
                name: '仰卧杠铃臂屈伸',
                sets: '4组 × 10-12次 | 组休60秒',
                tips: '反手握杠，腰背死死贴紧凳面，杠铃向头顶方向下放，大臂角度固定，三头肌主导发力',
                video: '../assets/videos/arm_tricep_barbell_lay.mp4'
            },
            {
                name: '直杆绳索下压',
                sets: '3组 × 12-15次 | 组休60秒',
                tips: '大臂夹紧身体两侧，下拉至手臂完全伸直，顶峰收紧三头，离心缓慢回放保持张力',
                video: '../assets/videos/arm_tricep_pushdown.mp4'
            },
            {
                name: '高位绳索锤式弯举',
                sets: '4组 × 12次 | 组休60秒',
                tips: '掌心相对，大臂固定不动，弯举至顶峰收缩，慢放保持张力，同时锻炼肱桡肌',
                video: '../assets/videos/arm_bicep_hammer_cable.mp4'
            },
            {
                name: '俯卧杠铃弯举',
                sets: '4组 × 8-12次 | 组休60秒',
                tips: '上斜凳俯卧，大臂前伸固定，二头发力完成弯举，身体不甩动、不借力，孤立刺激二头肌峰',
                video: '../assets/videos/arm_bicep_barbell_prone.mp4'
            },
            {
                name: '坐姿绳索弯举',
                sets: '3组 × 12-15次 | 组休60秒',
                tips: '大臂搭在膝盖上方固定，绳索拉向鼻子方向，顶峰收缩1秒，强化二头肌峰值与分离度',
                video: '../assets/videos/arm_bicep_cable_seated.mp4'
            }
        ]
    },
    {
        id: 'stretch',
        title: '全身拉伸',
        desc: '训练后完整放松流程',
        icon: '🧘',
        list: [
            {
                name: '靠墙胸肌对抗拉伸',
                sets: '每侧3组 × 5秒',
                tips: '手掌贴墙、屈肘90°，同侧脚向前迈步，胸口缓慢向前顶对抗发力，感受胸肌整体牵拉',
                video: '../assets/videos/stretch_chest_wall.mp4'
            },
            {
                name: '横臂肩前束拉伸',
                sets: '每侧3组 × 10秒',
                tips: '手臂横放胸前，另一只手向后拉压肘部，感受肩前束与中束牵拉，身体保持中立',
                video: '../assets/videos/stretch_shoulder_front.mp4'
            },
            {
                name: '靠墙顶肘背阔肌拉伸',
                sets: '每侧3组 × 10秒',
                tips: '手肘贴墙、躯干摆正，肘部主动推墙，肩胛骨向前上方送出，感受背阔肌外侧牵拉',
                video: '../assets/videos/stretch_lat_wall.mp4'
            },
            {
                name: '海豹式菱形肌拉伸',
                sets: '3组 × 10秒',
                tips: '俯卧双手向前伸直，胸口缓慢下沉，主动拉伸上背菱形肌，放松肩部整体紧张',
                video: '../assets/videos/stretch_rhomboid_seal.mp4'
            },
            {
                name: '靠墙肱二头肌拉伸',
                sets: '每侧3组 × 5秒',
                tips: '手肘微屈、大拇指朝外，手掌贴墙，手臂缓慢向前顶对抗，感受二头肌整体牵拉',
                video: '../assets/videos/stretch_bicep_wall.mp4'
            },
            {
                name: '过头肱三头肌拉伸',
                sets: '每侧3组 × 10秒',
                tips: '单侧手臂上举屈肘，手肘指向天花板，另一只手拉住手肘向对侧下方发力',
                video: '../assets/videos/stretch_tricep_overhead.mp4'
            },
            {
                name: '海豹式腹直肌拉伸',
                sets: '3组 × 10秒',
                tips: '俯卧双手撑于胸侧，缓慢推起上半身，骨盆贴地，感受腹部前侧完整拉伸',
                video: '../assets/videos/stretch_ab_seal.mp4'
            },
            {
                name: '仰卧臀部拉伸',
                sets: '每侧3组 × 20秒',
                tips: '仰卧，一侧腿屈膝搭在对侧大腿上，双手抱住对侧大腿向胸口拉动，感受臀部深层牵拉',
                video: '../assets/videos/stretch_glute_supine.mp4'
            },
            {
                name: '站姿股四头肌拉伸',
                sets: '每侧3组 × 30秒',
                tips: '单脚站立，手抓同侧脚踝拉向臀部，身体站直不前倾，感受大腿前侧牵拉',
                video: '../assets/videos/stretch_quad_stand.mp4'
            },
            {
                name: '坐姿腘绳肌拉伸',
                sets: '每侧3组 × 30秒',
                tips: '坐立一腿伸直勾脚尖，身体从髋部折叠前倾，背部挺直，感受大腿后侧牵拉',
                video: '../assets/videos/stretch_hamstring_seat.mp4'
            },
            {
                name: '站姿台阶小腿拉伸',
                sets: '每侧3组 × 20秒',
                tips: '前脚掌踩台阶，脚跟缓慢下沉，感受小腿腓肠肌牵拉；膝盖微屈可侧重比目鱼肌',
                video: '../assets/videos/stretch_calf_step.mp4'
            },
            {
                name: '斜方肌侧拉伸',
                sets: '每侧3组 × 10秒',
                tips: '头部向一侧倾斜，对侧手轻拉头部辅助，放松斜方肌上束，缓解肩部代偿紧张',
                video: '../assets/videos/stretch_trap_side.mp4'
            }
        ]
    }
]
