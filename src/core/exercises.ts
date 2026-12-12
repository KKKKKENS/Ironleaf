import type { Exercise, Pattern } from './types';

// The catalog. Within each pattern, entries are listed in order of preference: the planner
// takes the first one the user has the equipment for and whose level fits their experience.
// Names and cues are our own wording. `imageId` points at a folder of yuhonas/free-exercise-db
// (Unlicense); verify image provenance before a commercial release (see docs/borrow-notes.md).

const e = (x: Exercise) => x;

export const EXERCISES: Exercise[] = [
  // ── squat ───────────────────────────────────────────────────────────
  e({ id: 'leg-press', pattern: 'squat', needs: ['machines'], level: 1, load: 'weight', stepKg: 5, imageId: 'Leg_Press',
    name: { en: 'Leg press', zh: '腿举' },
    cues: { en: ['Feet shoulder-width, mid-platform', 'Lower until knees reach about 90°', 'Do not lock your knees at the top'],
            zh: ['双脚与肩同宽，踩在踏板中间', '下放到膝盖约 90 度', '推起时膝盖不要锁死'] } }),
  e({ id: 'goblet-squat', pattern: 'squat', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2,
    name: { en: 'Goblet squat', zh: '高脚杯深蹲' },
    cues: { en: ['Hold one dumbbell at your chest', 'Sit between your heels, chest up', 'Knees follow your toes'],
            zh: ['双手捧一只哑铃贴在胸前', '往两脚之间坐下去，胸口挺起', '膝盖和脚尖方向一致'] } }),
  e({ id: 'kb-goblet-squat', pattern: 'squat', needs: ['kettlebell'], level: 1, load: 'weight', stepKg: 4, imageId: 'Goblet_Squat',
    name: { en: 'Kettlebell goblet squat', zh: '壶铃高脚杯深蹲' },
    cues: { en: ['Hold the bell by the horns at your chest', 'Sit down and back, chest up', 'Push the floor away to stand'],
            zh: ['双手握住壶铃把手放在胸前', '向下向后坐，胸口挺起', '脚踩地把身体推起来'] } }),
  e({ id: 'barbell-squat', pattern: 'squat', needs: ['barbell'], level: 2, load: 'weight', stepKg: 2.5, imageId: 'Barbell_Squat',
    name: { en: 'Barbell back squat', zh: '杠铃深蹲' },
    cues: { en: ['Bar on your upper back, not your neck', 'Brace your belly before each rep', 'Hips and chest rise together'],
            zh: ['杠铃放在上背，不压脖子', '每次下蹲前先收紧腹部', '起身时臀部和胸口一起上升'] } }),
  e({ id: 'box-squat', pattern: 'squat', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Squat to chair', zh: '坐椅深蹲' },
    cues: { en: ['Stand in front of a chair', 'Sit back until you just touch it', 'Stand up without rocking'],
            zh: ['站在椅子前面', '向后坐到刚好碰到椅面', '不借惯性直接站起'] } }),
  e({ id: 'bodyweight-squat', pattern: 'squat', needs: [], level: 2, load: 'bodyweight', imageId: 'Bodyweight_Squat',
    name: { en: 'Bodyweight squat', zh: '徒手深蹲' },
    cues: { en: ['Arms forward for balance', 'Go as deep as you can with a flat back', 'Heels stay down'],
            zh: ['双手前伸保持平衡', '背部挺直，尽量蹲深', '脚跟不离地'] } }),

  // ── hinge ───────────────────────────────────────────────────────────
  e({ id: 'db-rdl', pattern: 'hinge', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2, imageId: 'Stiff-Legged_Dumbbell_Deadlift',
    name: { en: 'Dumbbell Romanian deadlift', zh: '哑铃罗马尼亚硬拉' },
    cues: { en: ['Soft knees, push your hips back', 'Dumbbells slide down your thighs', 'Stop when you feel the hamstrings stretch'],
            zh: ['膝盖微屈，臀部向后推', '哑铃贴着大腿往下滑', '大腿后侧有拉伸感就停'] } }),
  e({ id: 'kb-deadlift', pattern: 'hinge', needs: ['kettlebell'], level: 1, load: 'weight', stepKg: 4,
    name: { en: 'Kettlebell deadlift', zh: '壶铃硬拉' },
    cues: { en: ['Bell between your feet', 'Hips back, flat back, grab the handle', 'Stand tall by squeezing your glutes'],
            zh: ['壶铃放在两脚之间', '臀部后推、背部平直，握住把手', '夹紧臀部站直'] } }),
  e({ id: 'barbell-rdl', pattern: 'hinge', needs: ['barbell'], level: 2, load: 'weight', stepKg: 2.5, imageId: 'Romanian_Deadlift',
    name: { en: 'Barbell Romanian deadlift', zh: '杠铃罗马尼亚硬拉' },
    cues: { en: ['Bar close to your legs the whole way', 'Hips back, back flat', 'Squeeze your glutes to stand'],
            zh: ['杠铃全程贴近双腿', '臀部后推，背部平直', '夹臀站起'] } }),
  e({ id: 'band-pull-through', pattern: 'hinge', needs: ['bands'], level: 1, load: 'bodyweight', imageId: 'Band_Good_Morning_Pull_Through',
    name: { en: 'Band pull-through', zh: '弹力带髋屈伸' },
    cues: { en: ['Anchor the band low behind you', 'Hinge forward, let the band pull your hands back', 'Drive your hips forward to stand'],
            zh: ['弹力带固定在身后低处', '身体前倾，让弹力带把手拉向后方', '髋部向前顶，站直'] } }),
  e({ id: 'good-morning-bw', pattern: 'hinge', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Bodyweight hip hinge', zh: '徒手髋铰链' },
    cues: { en: ['Hands on your hips', 'Push hips back until your torso is near flat', 'Keep your back straight'],
            zh: ['双手叉腰', '臀部后推，上身接近水平', '背部始终挺直'] } }),

  // ── lunge ───────────────────────────────────────────────────────────
  e({ id: 'db-split-squat', pattern: 'lunge', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2, imageId: 'Split_Squat_with_Dumbbells',
    name: { en: 'Dumbbell split squat', zh: '哑铃分腿蹲' },
    cues: { en: ['Long stance, feet hip-width apart', 'Drop the back knee straight down', 'Count reps per side'],
            zh: ['前后大步站，两脚左右分开与髋同宽', '后膝垂直向下降', '每边分别计次数'] } }),
  e({ id: 'split-squat', pattern: 'lunge', needs: [], level: 1, load: 'bodyweight', imageId: 'Split_Squats',
    name: { en: 'Split squat', zh: '分腿蹲' },
    cues: { en: ['Hold a wall or chair if needed', 'Back knee goes straight down', 'Count reps per side'],
            zh: ['需要的话扶墙或椅子', '后膝垂直向下', '每边分别计次数'] } }),
  e({ id: 'db-reverse-lunge', pattern: 'lunge', needs: ['dumbbells'], level: 2, load: 'weight', stepKg: 2, imageId: 'Dumbbell_Rear_Lunge',
    name: { en: 'Dumbbell reverse lunge', zh: '哑铃后撤弓步' },
    cues: { en: ['Step back, not forward', 'Front knee stays over the foot', 'Push through the front heel'],
            zh: ['向后撤步', '前膝保持在脚的上方', '用前脚脚跟发力站起'] } }),
  e({ id: 'walking-lunge', pattern: 'lunge', needs: [], level: 2, load: 'bodyweight', imageId: 'Bodyweight_Walking_Lunge',
    name: { en: 'Walking lunge', zh: '行进弓步' },
    cues: { en: ['Tall torso', 'Both knees bend to about 90°', 'Count reps per side'],
            zh: ['上身挺直', '两膝都弯到约 90 度', '每边分别计次数'] } }),

  // ── horizontal push ─────────────────────────────────────────────────
  e({ id: 'machine-chest-press', pattern: 'hpush', needs: ['machines'], level: 1, load: 'weight', stepKg: 5, imageId: 'Leverage_Chest_Press',
    name: { en: 'Machine chest press', zh: '器械推胸' },
    cues: { en: ['Handles level with mid-chest', 'Shoulder blades pinned to the pad', 'Push out, control the way back'],
            zh: ['把手高度对准胸口中部', '肩胛骨贴紧靠背', '推出去，慢慢收回来'] } }),
  e({ id: 'db-bench-press', pattern: 'hpush', needs: ['dumbbells', 'bench'], level: 1, load: 'weight', stepKg: 2, imageId: 'Dumbbell_Bench_Press',
    name: { en: 'Dumbbell bench press', zh: '哑铃卧推' },
    cues: { en: ['Feet flat, shoulder blades squeezed', 'Lower to the sides of your chest', 'Press up and slightly together'],
            zh: ['双脚踩稳，肩胛骨收紧', '哑铃下放到胸口两侧', '向上推起并稍微靠拢'] } }),
  e({ id: 'db-floor-press', pattern: 'hpush', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2, imageId: 'Dumbbell_Floor_Press',
    name: { en: 'Dumbbell floor press', zh: '哑铃地板卧推' },
    cues: { en: ['Lie on the floor, knees bent', 'Lower until your elbows touch the floor', 'Press straight up'],
            zh: ['躺在地上，屈膝', '下放到手肘轻碰地面', '垂直向上推'] } }),
  e({ id: 'barbell-bench', pattern: 'hpush', needs: ['barbell', 'bench'], level: 2, load: 'weight', stepKg: 2.5, imageId: 'Barbell_Bench_Press_-_Medium_Grip',
    name: { en: 'Barbell bench press', zh: '杠铃卧推' },
    cues: { en: ['Use safety pins or a spotter', 'Touch your lower chest', 'Feet planted, glutes on the bench'],
            zh: ['开保护杠或找人保护', '杠铃触到胸口下沿', '双脚踩实，臀部不离凳'] } }),
  e({ id: 'incline-push-up', pattern: 'hpush', needs: [], level: 1, load: 'bodyweight', imageId: 'Incline_Push-Up',
    name: { en: 'Incline push-up', zh: '上斜俯卧撑' },
    cues: { en: ['Hands on a table, counter or wall', 'Body in one straight line', 'Higher hands = easier'],
            zh: ['双手撑在桌子、台面或墙上', '身体保持一条直线', '手撑得越高越容易'] } }),
  e({ id: 'push-up', pattern: 'hpush', needs: [], level: 2, load: 'bodyweight', imageId: 'Pushups',
    name: { en: 'Push-up', zh: '俯卧撑' },
    cues: { en: ['Hands under your shoulders', 'Elbows about 45° from your body', 'Chest to a fist above the floor'],
            zh: ['双手在肩膀正下方', '手肘与身体约成 45 度', '胸口降到离地一拳'] } }),
  e({ id: 'feet-up-push-up', pattern: 'hpush', needs: [], level: 3, load: 'bodyweight', imageId: 'Push-Ups_With_Feet_Elevated',
    name: { en: 'Feet-elevated push-up', zh: '脚垫高俯卧撑' },
    cues: { en: ['Feet on a chair or step', 'Keep your hips in line', 'Full range every rep'],
            zh: ['双脚放在椅子或台阶上', '臀部不塌不翘', '每次都做满幅度'] } }),

  // ── horizontal pull ─────────────────────────────────────────────────
  e({ id: 'seated-cable-row', pattern: 'hpull', needs: ['cable'], level: 1, load: 'weight', stepKg: 2.5, imageId: 'Seated_Cable_Rows',
    name: { en: 'Seated cable row', zh: '坐姿绳索划船' },
    cues: { en: ['Sit tall, slight knee bend', 'Pull to your belly button', 'Squeeze shoulder blades, then let go slowly'],
            zh: ['坐直，膝盖微屈', '拉到肚脐位置', '夹紧肩胛骨，再慢慢放回'] } }),
  e({ id: 'one-arm-db-row', pattern: 'hpull', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2, imageId: 'One-Arm_Dumbbell_Row',
    name: { en: 'One-arm dumbbell row', zh: '单臂哑铃划船' },
    cues: { en: ['Support yourself on a bench or chair', 'Pull the dumbbell to your hip', 'Count reps per side'],
            zh: ['一手一膝撑在凳子或椅子上', '把哑铃拉向髋部', '每边分别计次数'] } }),
  e({ id: 'band-row', pattern: 'hpull', needs: ['bands'], level: 1, load: 'bodyweight',
    name: { en: 'Band row', zh: '弹力带划船' },
    cues: { en: ['Anchor the band at chest height or loop it round your feet', 'Pull elbows back past your body', 'Pause and squeeze'],
            zh: ['弹力带固定在胸口高度，或绕在脚底', '手肘往后拉过身体', '停一下，夹紧背部'] } }),
  e({ id: 'kb-row', pattern: 'hpull', needs: ['kettlebell'], level: 1, load: 'weight', stepKg: 4,
    name: { en: 'Kettlebell row', zh: '壶铃划船' },
    cues: { en: ['Hinge forward, flat back', 'Pull the bell to your hip', 'Count reps per side'],
            zh: ['上身前倾，背部平直', '把壶铃拉向髋部', '每边分别计次数'] } }),
  e({ id: 'barbell-row', pattern: 'hpull', needs: ['barbell'], level: 2, load: 'weight', stepKg: 2.5, imageId: 'Bent_Over_Barbell_Row',
    name: { en: 'Barbell row', zh: '杠铃划船' },
    cues: { en: ['Torso about 45°, back flat', 'Pull to your lower ribs', 'No swinging'],
            zh: ['上身约 45 度，背部平直', '拉到下肋位置', '不要借力甩'] } }),
  e({ id: 'table-row', pattern: 'hpull', needs: [], level: 2, load: 'bodyweight', imageId: 'Inverted_Row',
    name: { en: 'Table row', zh: '桌下反向划船' },
    cues: { en: ['Only under a sturdy table', 'Body straight, pull chest to the edge', 'Bend knees to make it easier'],
            zh: ['只在结实的桌子下做', '身体挺直，把胸口拉向桌沿', '屈膝会更容易'] } }),
  e({ id: 'prone-y-raise', pattern: 'hpull', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Prone Y raise', zh: '俯卧 Y 字举' },
    cues: { en: ['Lie face down, arms in a Y', 'Lift arms by squeezing your upper back', 'Hold one second at the top'],
            zh: ['俯卧，双臂摆成 Y 字', '收紧上背把手臂抬起', '顶端停一秒'] } }),

  // ── vertical push ───────────────────────────────────────────────────
  e({ id: 'seated-db-press', pattern: 'vpush', needs: ['dumbbells'], level: 1, load: 'weight', stepKg: 2, imageId: 'Seated_Dumbbell_Press',
    name: { en: 'Seated dumbbell press', zh: '坐姿哑铃推举' },
    cues: { en: ['Sit tall with your back supported', 'Start at ear height', 'Press up without arching your back'],
            zh: ['坐直，背靠稳', '哑铃从耳朵高度开始', '向上推，腰不要反弓'] } }),
  e({ id: 'machine-shoulder-press', pattern: 'vpush', needs: ['machines'], level: 1, load: 'weight', stepKg: 5,
    name: { en: 'Machine shoulder press', zh: '器械肩推' },
    cues: { en: ['Handles start at shoulder height', 'Press up, do not shrug', 'Lower under control'],
            zh: ['把手从肩膀高度开始', '向上推，不耸肩', '控制着放下'] } }),
  e({ id: 'band-overhead-press', pattern: 'vpush', needs: ['bands'], level: 1, load: 'bodyweight',
    name: { en: 'Band overhead press', zh: '弹力带推举' },
    cues: { en: ['Stand on the band', 'Press hands straight overhead', 'Ribs down, no back arch'],
            zh: ['双脚踩住弹力带', '双手向头顶推直', '收住肋骨，腰不反弓'] } }),
  e({ id: 'kb-press', pattern: 'vpush', needs: ['kettlebell'], level: 2, load: 'weight', stepKg: 4, imageId: 'Kettlebell_Seated_Press',
    name: { en: 'Kettlebell press', zh: '壶铃推举' },
    cues: { en: ['Bell rests on your forearm', 'Press up, biceps by your ear', 'Count reps per side'],
            zh: ['壶铃靠在前臂外侧', '向上推到上臂贴近耳朵', '每边分别计次数'] } }),
  e({ id: 'overhead-press', pattern: 'vpush', needs: ['barbell'], level: 3, load: 'weight', stepKg: 2.5, imageId: 'Standing_Military_Press',
    name: { en: 'Barbell overhead press', zh: '杠铃站姿推举' },
    cues: { en: ['Squeeze glutes and belly', 'Move your head back, bar goes straight up', 'Head through at the top'],
            zh: ['夹臀收腹', '头稍后让，杠铃直线上推', '推到顶时头回到杠铃下方'] } }),
  e({ id: 'pike-push-up', pattern: 'vpush', needs: [], level: 2, load: 'bodyweight',
    name: { en: 'Pike push-up', zh: '屈体俯卧撑' },
    cues: { en: ['Hips high, body in an upside-down V', 'Lower the top of your head toward the floor', 'Press back up'],
            zh: ['臀部抬高，身体成倒 V 字', '头顶朝地面方向下降', '推回起始位置'] } }),
  e({ id: 'wall-slide', pattern: 'vpush', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Wall slide', zh: '靠墙上滑' },
    cues: { en: ['Back and arms against a wall', 'Slide your arms up and down slowly', 'Keep your lower back touching the wall'],
            zh: ['背和手臂贴墙', '手臂沿墙慢慢上下滑动', '下背部始终贴墙'] } }),

  // ── vertical pull ───────────────────────────────────────────────────
  e({ id: 'lat-pulldown', pattern: 'vpull', needs: ['cable'], level: 1, load: 'weight', stepKg: 2.5, imageId: 'Wide-Grip_Lat_Pulldown',
    name: { en: 'Lat pulldown', zh: '高位下拉' },
    cues: { en: ['Thighs locked under the pad', 'Pull the bar to your upper chest', 'Lead with your elbows'],
            zh: ['大腿卡紧在垫子下', '把杆拉到上胸口', '用手肘带动下拉'] } }),
  e({ id: 'band-pulldown', pattern: 'vpull', needs: ['bands'], level: 1, load: 'bodyweight',
    name: { en: 'Band pulldown', zh: '弹力带下拉' },
    cues: { en: ['Anchor the band high (door anchor)', 'Pull elbows down to your sides', 'Control the way up'],
            zh: ['弹力带固定在高处（门锚）', '手肘向下拉到身体两侧', '慢慢放回'] } }),
  e({ id: 'assisted-pull-up', pattern: 'vpull', needs: ['pullupBar', 'bands'], level: 2, load: 'bodyweight', imageId: 'Band_Assisted_Pull-Up',
    name: { en: 'Band-assisted pull-up', zh: '弹力带辅助引体向上' },
    cues: { en: ['Loop the band over the bar, foot or knee in it', 'Pull your chest toward the bar', 'Lower all the way down'],
            zh: ['弹力带挂在单杠上，脚或膝盖踩进去', '把胸口拉向单杠', '完全放下再做下一次'] } }),
  e({ id: 'negative-pull-up', pattern: 'vpull', needs: ['pullupBar'], level: 2, load: 'bodyweight',
    name: { en: 'Negative pull-up', zh: '离心引体向上' },
    cues: { en: ['Jump or step to the top position', 'Lower yourself for 3–5 seconds', 'Each slow lowering is one rep'],
            zh: ['跳或踩上去到顶端位置', '用 3～5 秒慢慢放下', '每次慢放算一次'] } }),
  e({ id: 'pull-up', pattern: 'vpull', needs: ['pullupBar'], level: 3, load: 'bodyweight', imageId: 'Pullups',
    name: { en: 'Pull-up', zh: '引体向上' },
    cues: { en: ['Start from a dead hang', 'Chin over the bar', 'No kipping'],
            zh: ['从完全悬垂开始', '下巴过杠', '不要甩腿借力'] } }),
  e({ id: 'doorframe-row', pattern: 'vpull', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Towel doorframe row', zh: '门框毛巾划船' },
    cues: { en: ['Wrap a towel round a solid door frame', 'Lean back, arms straight', 'Pull yourself in, elbows down'],
            zh: ['把毛巾绕在结实的门框上', '身体后仰，手臂伸直', '手肘向下，把身体拉近'] } }),

  // ── glute ───────────────────────────────────────────────────────────
  e({ id: 'glute-bridge', pattern: 'glute', needs: [], level: 1, load: 'bodyweight', imageId: 'Butt_Lift_Bridge',
    name: { en: 'Glute bridge', zh: '臀桥' },
    cues: { en: ['Feet close to your hips', 'Push through your heels', 'Squeeze at the top for one second'],
            zh: ['双脚靠近臀部', '脚跟发力', '顶端夹臀停一秒'] } }),
  e({ id: 'single-leg-bridge', pattern: 'glute', needs: [], level: 2, load: 'bodyweight', imageId: 'Single_Leg_Glute_Bridge',
    name: { en: 'Single-leg glute bridge', zh: '单腿臀桥' },
    cues: { en: ['One foot down, the other leg up', 'Keep your hips level', 'Count reps per side'],
            zh: ['一只脚踩地，另一条腿抬起', '骨盆保持水平', '每边分别计次数'] } }),
  e({ id: 'barbell-hip-thrust', pattern: 'glute', needs: ['barbell', 'bench'], level: 2, load: 'weight', stepKg: 2.5, imageId: 'Barbell_Hip_Thrust',
    name: { en: 'Barbell hip thrust', zh: '杠铃臀推' },
    cues: { en: ['Upper back on the bench, pad on the bar', 'Chin tucked, ribs down', 'Hips up until your body is flat'],
            zh: ['上背靠在凳子上，杠铃加护垫', '收下巴，收肋骨', '顶髋到身体水平'] } }),

  // ── core ────────────────────────────────────────────────────────────
  e({ id: 'dead-bug', pattern: 'core', needs: [], level: 1, load: 'bodyweight', imageId: 'Dead_Bug',
    name: { en: 'Dead bug', zh: '死虫' },
    cues: { en: ['Lower back pressed into the floor', 'Lower opposite arm and leg slowly', 'Count reps per side'],
            zh: ['下背部压紧地面', '慢慢放下对侧的手和腿', '每边分别计次数'] } }),
  e({ id: 'plank', pattern: 'core', needs: [], level: 1, load: 'time', imageId: 'Plank',
    name: { en: 'Plank', zh: '平板支撑' },
    cues: { en: ['Elbows under shoulders', 'Squeeze glutes, do not let hips sag', 'Breathe normally'],
            zh: ['手肘在肩膀正下方', '夹臀，别让腰塌下去', '正常呼吸'] } }),
  e({ id: 'side-plank', pattern: 'core', needs: [], level: 2, load: 'time', imageId: 'Side_Bridge',
    name: { en: 'Side plank', zh: '侧平板支撑' },
    cues: { en: ['Elbow under shoulder', 'Body in a straight line', 'Time is per side'],
            zh: ['手肘在肩膀正下方', '身体成一条直线', '时间按每边算'] } }),
  e({ id: 'bird-dog', pattern: 'core', needs: [], level: 1, load: 'bodyweight',
    name: { en: 'Bird dog', zh: '鸟狗式' },
    cues: { en: ['On hands and knees', 'Reach opposite arm and leg long', 'Keep your back still, count per side'],
            zh: ['四点跪姿', '对侧手脚同时伸直', '背部保持不动，每边分别计次数'] } }),
  e({ id: 'pallof-press', pattern: 'core', needs: ['cable'], level: 1, load: 'weight', stepKg: 2.5, imageId: 'Pallof_Press',
    name: { en: 'Pallof press', zh: '抗旋转推' },
    cues: { en: ['Stand side-on to the cable', 'Press hands straight out, resist the twist', 'Count reps per side'],
            zh: ['侧对绳索站立', '双手向前推直，对抗身体被拉转', '每边分别计次数'] } }),
];

const byId = new Map(EXERCISES.map((x) => [x.id, x]));

export function getExercise(id: string): Exercise {
  const x = byId.get(id);
  if (!x) throw new Error(`unknown exercise: ${id}`);
  return x;
}

export function findExercise(id: string): Exercise | undefined {
  return byId.get(id);
}

export function exercisesFor(pattern: Pattern): Exercise[] {
  return EXERCISES.filter((x) => x.pattern === pattern);
}

export const IMAGE_BASE = 'https://raw.githubusercontent.com/yuhonas/free-exercise-db/main/exercises/';

export function imageUrl(x: Exercise, frame: 0 | 1 = 0): string | undefined {
  return x.imageId ? `${IMAGE_BASE}${x.imageId}/${frame}.jpg` : undefined;
}
