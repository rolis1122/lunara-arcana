// Tarot: question topics and topic texts (EN). Runs in the page, no AI.
window.TT = window.TT || {};
window.TT.en = {
  topics: {
    love: { sym: '❤️', name: 'Love', stems: ['marry', 'married', 'wedding', 'propos', 'get back', 'come back', 'soulmate', 'twin flame', 'single', 'dating', 'date=', 'cheat', 'breakup', 'break up', 'love', 'lover', 'relationship', 'partner', 'boyfriend', 'girlfriend', 'husband', 'wife', 'ex=', 'date=', 'dating', 'marry', 'marriage', 'wedding', 'romanc', 'romantic', 'crush', 'soulmate', 'heart', 'breakup', 'break up', 'divorce', 'passion', 'intimacy'] },
    work: { sym: '💼', name: 'Work and career', stems: ['quit', 'resign', 'laid off', 'layoff', 'new job', 'raise', 'salary', 'promot', 'career', 'interview', 'job', 'work', 'career', 'boss', 'colleague', 'coworker', 'office', 'business', 'company', 'project', 'promotion', 'interview', 'hire', 'hired', 'fired', 'profession', 'study', 'exam', 'school', 'universit', 'vacancy', 'employ'] },
    money: { sym: '🪙', name: 'Money', stems: ['rich', 'win the lottery', 'afford', 'mortgage', 'debt', 'pay off', 'savings', 'paycheck', 'income', 'money', 'financ', 'income', 'salary', 'debt', 'loan', 'bank', 'invest', 'rich', 'wealth', 'afford', 'profit', 'saving', 'savings', 'spend', 'inherit', 'lottery', 'pay=', 'buy', 'sell', 'earn'] },
    health: { sym: '🌿', name: 'Wellbeing', stems: ['recover', 'surgery', 'therapy', 'sleep', 'insomnia', 'tired', 'exhausted', 'burn', 'health', 'healthy', 'sick', 'ill=', 'illness', 'doctor', 'body', 'pain', 'tired', 'exhaust', 'energy', 'sleep', 'weight', 'surgery', 'recover', 'heal', 'stress', 'anxiet', 'anxious', 'diet', 'burnout', 'depress', 'wellbeing', 'well-being'] },
    family: { sym: '🏠', name: 'Family', stems: ['pregnan', 'baby', 'kids', 'children', 'in-law', 'parents', 'mother', 'father', 'sibling', 'family', 'mother', 'father', 'mom', 'mum', 'dad', 'parent', 'child', 'kids', 'son=', 'daughter', 'brother', 'sister', 'relative', 'grandm', 'grandf', 'home', 'house', 'sibling', 'in-law'] },
    friend: { sym: '🤝', name: 'Friendship', stems: ['friends', 'friendship', 'best friend', 'bff', 'roommate', 'friend', 'buddy', 'companion', 'social', 'acquaint', 'neighbo', 'community', 'circle'] },
    growth: { sym: '🌱', name: 'Personal growth', stems: ['happy', 'purpose', 'who am i', 'find myself', 'meaning of life', 'self-', 'confidence', 'destiny', 'karma', 'myself', 'growth', 'grow', 'develop', 'spiritual', 'purpose', 'meaning', 'life path', 'talent', 'calling', 'confidence', 'inner', 'personal', 'happiness', 'happy', 'self', 'dream', 'learn', 'peace'] },
    choice: { sym: '🧭', name: 'Choice and decision', stems: ['should i', 'or not', 'stay or', 'leave or', 'which one', 'what to choose', 'accept the', 'decline', 'choose', 'choice', 'decision', 'decide', 'should i', 'which', 'option', 'move', 'relocate', 'accept', 'dilemma', 'stay or', 'leave or', 'between', 'take the', 'risk'] }
  },
  order: ['love', 'work', 'money', 'health', 'family', 'friend', 'growth', 'choice'],
  qtype: {
    when: ['when', 'how long', 'how soon', 'how fast'],
    yesno: ['will ', 'should ', 'can ', 'could ', 'would ', 'do ', 'does ', 'did ', 'is ', 'are ', 'am ', 'shall ', 'has ', 'have '],
    act: ['what should i', 'what do i', 'what can i', 'how can i', 'how do i', 'how should i', 'what to do', 'how to ']
  },
  adv: {
    love: [
      ['Feelings flow freely: an open heart and sincerity bring closeness right now.', 'Feelings are held back or unspoken. Before your heart opens, be honest with yourself about what you really want.'],
      ['Clear, honest conversation matters in love. A calmly spoken word can solve a lot.', 'Unspoken blame or misunderstanding presses on the relationship. Argue less and listen more.'],
      ['Love shows itself through loyalty, care and steady presence, not loud words.', 'Clinging or too much practicality can smother romance. Make time for closeness.'],
      ['Passion and spark are present. The relationship has life and the wish to move forward together.', 'Passion can flare into arguments or burn out. Take a breath before you react.'],
      ['Courage is needed: you can take the first step in matters of the heart when you are ready.', 'Uncertainty or too much haste disturbs closeness. Let the relationship ripen at its own pace.'],
      ['Stillness and intuition lead here. Listen to what your heart feels and do not rush events.', 'Hidden hurt or self-deception. Give yourself time before you trust again.'],
      ['A very good sign for love: harmony, warmth and gratitude strengthen the bond.', 'Love is there, but doubt or taking each other for granted gets in the way. Remind each other what unites you.'],
      ['The relationship is going through change or a test. What is true will grow stronger; what is not will fall away.', 'An old pattern repeats and is hard to break. Recognise it and choose differently.']
    ],
    work: [
      ['At work, warmth and good relations with people help you. Creativity and humanity are your strength.', 'You may feel tired or dissatisfied at work. Look after your needs before you burn out.'],
      ['Clear thinking and good communication lead to success. Word agreements precisely and write them down.', 'Misunderstandings or tension are possible at work. Check the details and do not rush your words.'],
      ['Patient, honest work brings steady results. Your diligence will be noticed.', 'Getting stuck on small things or instability. Review plans and do not take everything too heavily.'],
      ['Energy, initiative and plenty of ideas. A good time to start or push a project.', 'Energy is scattered and projects stand still. Choose one main goal.'],
      ['Time to act and take the lead. A new start at work or a new idea takes courage.', 'A start that is too hasty or unsure. Think through your steps before you begin.'],
      ['Reflection and learning matter. Think about what is truly meaningful for you at work.', 'Hidden information or unclear direction. Do not take on too much until things are clear.'],
      ['Success and recognition are close. Your work bears fruit and you can feel appreciated.', 'Success is delayed or unappreciated. Be patient and do not let yourself be used.'],
      ['Change or a test is coming at work. Adapting is the key, and the new may turn out better.', 'Resistance to change slows progress. Let go of what no longer works.']
    ],
    money: [
      ['Finances improve when you decide with calm. Generosity and gratitude invite abundance.', 'Overspending or money decisions driven by emotion. Wait a day before a purchase.'],
      ['Clear thinking helps with money. Review expenses and contracts and write down a plan.', 'Confusion or fear about money brings haste. Do not sign or promise without reading the details.'],
      ['Steady income and thoughtful saving. This is the most favourable card for money matters.', 'Stinginess or squandering. Look for the middle way between security and enjoyment.'],
      ['Income sources grow if you act actively. New chances to earn can come through work or initiative.', 'Big plans without a base. Do not start something new until you have a safety reserve.'],
      ['A new financial start or opportunity. Use it, but with a clear plan.', 'A hasty investment or risky step. First check exactly what you would gain.'],
      ['In money matters trust your intuition, but do not hurry. The best decision ripens in quiet.', 'Hidden costs or an unclear picture. Put your overview in order before changing anything.'],
      ['A favourable period for finances: abundance and support. Share, and protect what you gain.', 'Too much reliance on luck. Keep in order what you already have.'],
      ['Fluctuation or a test in finances is possible. Prepare a reserve and do not risk everything at once.', 'Resistance to needed changes in spending. The sooner you adapt, the easier it will be.']
    ],
    health: [
      ['Emotional balance and gentleness toward yourself support wellbeing. Allow yourself to rest and to feel.', 'Emotions can be draining. Let yourself talk things out and do not carry other people\'s pain.'],
      ['Peace of mind matters. Fewer worries and ruminations, more clear, calming habits.', 'Worry and restlessness keep you from resting. Breathing, walks and a talk with someone close help.'],
      ['A steady rhythm, movement and ordinary habits support the body. Small steps are enough.', 'Ignored tiredness or a disordered routine. Listen to your body and do not try to endure everything.'],
      ['Energy and joy of life return when you move and do what you enjoy.', 'A risk of burnout. Too many tasks at once, so plan time to rest.'],
      ['A fresh start in caring for yourself: the habits you begin now will last.', 'Impatience with yourself or hasty changes. Return to a slow, gentle approach.'],
      ['Quiet rest, sleep and reflection help you recover. Listen to your needs.', 'Too much withdrawal or ignored signals. If something worries you, talk to a doctor.'],
      ['A good time for recovery and regaining strength. Take care and you will feel better.', 'Too much trust that everything will be fine anyway. Do not forget the regular basics.'],
      ['Body and mind ask for a change of habits. Take signs of overload seriously.', 'Old habits repeat. A small, steady step gives more than a big resolution.']
    ],
    family: [
      ['Warmth and support in the family. Open feelings and time together strengthen bonds.', 'Unspoken pain in the family. Show understanding and think about what each person truly needs.'],
      ['An honest family conversation matters. Questions talked through calmly clear the air.', 'Arguments or misunderstanding. Do not criticise sharply, and let the other speak.'],
      ['Stability, a safe home and practical help. Care shows in deeds.', 'Too much control or money quarrels. Remember that closeness matters more than things.'],
      ['The family has life, shared plans and energy. Celebrations or shared events bring you closer.', 'Too much noise or tension at home. Find time for quiet togetherness.'],
      ['Time to take responsibility or set a new order in the family. Firmly, but kindly.', 'Stubbornness or a power struggle at home. Wait and look for a compromise.'],
      ['Home needs peace and quiet. Listen to those close to you and say what is on your heart.', 'Withdrawal or unspoken secrets. Open the conversation gradually, without pressure.'],
      ['A very good sign for family: love, togetherness and gratitude. Celebration and abundance.', 'Family bonds feel taken for granted. Say thank you and spend unhurried time together.'],
      ['Change or a test in the family. Forgive and look for a new shared order.', 'Old pain or roles repeat. Recognise it and try to respond differently.']
    ],
    friend: [
      ['Great warmth and trust in friendship. A close person can offer support.', 'Disappointment or unspoken feelings in a friendship. Say what hurts, gently.'],
      ['Honest conversation is important. Clear communication strengthens friendship.', 'Misunderstandings or gossip. Check the facts before you believe.'],
      ['Friendship proven by time, and practical help. Loyalty matters more than numbers.', 'A friendship built on convenience or duty. Think about who is truly important.'],
      ['Fun company and new contacts. Shared activities bring people closer.', 'Rivalry or quarrels in a group. Do not judge friends by their success.'],
      ['Time to start a new friendship or revive an old one. The first step is yours.', 'Trusting too fast, or pressure. Let friendship grow naturally.'],
      ['A small, trusted circle is better than a crowd. Listen to your intuition about people.', 'Loneliness or hidden motives. Be careful whom you trust with secrets.'],
      ['Friendship blossoms: joy, gratitude and celebrating together.', 'Friendship is taken for granted. Show people that they matter to you.'],
      ['A friendship goes through a test or change. Some people will stay and some will go, and that is natural.', 'Old quarrels or dependence. Let go of what no longer supports you.']
    ],
    growth: [
      ['Inner growth starts with feelings: listen to yourself and be kind to yourself.', 'Emotions are limiting you. Acknowledge your feelings, but do not let them run everything.'],
      ['Clear thinking and honesty with yourself. Noticing your limiting thought patterns is already growth.', 'Self-criticism and worry take over. Replace the critic with a supportive inner voice.'],
      ['Growth happens step by step: the habits you keep shape your future.', 'Too much focus on results. Let yourself learn without haste.'],
      ['Inspiration and energy lead you to your calling. Create, move, try things.', 'Energy is scattered. Choose one direction and stay with it.'],
      ['A new step and the courage to be yourself. Start small, but start.', 'Self-doubt or fear. Do not wait for the "perfect moment".'],
      ['Quiet, reflection and intuition bring answers. Plan time to be alone.', 'Avoiding your inner voice. Do not hide in activity when you need to stop.'],
      ['A good growth sign: gratitude, joy and recognising your strengths. Celebrate what you have already achieved.', 'You undervalue your progress. Remind yourself how far you have come.'],
      ['Life nudges you to change. The test here is a teacher, and what hurts shows where to grow.', 'Resistance to change. Allow yourself to let go of an old self you no longer are.']
    ],
    choice: [
      ['When choosing, follow your heart, but check that it is not speaking only for your wishes.', 'Emotions cloud the view. Do not decide while you are too stirred up.'],
      ['Weigh honestly: facts, pros and cons. A clear head helps you decide.', 'Too much thinking and no action. Choose your criteria and decide.'],
      ['Think about practical consequences: cost, stability and long-term benefit.', 'Fear of losing security blocks the choice. Ask yourself which is the bigger risk: staying or changing.'],
      ['The choice that inspires you and gives you energy is usually the right one. Dare.', 'Scattered wishes. Find what truly matters to you and start with that.'],
      ['Time to make a choice and take responsibility. A decisive step brings clarity.', 'Haste or hesitation. Give yourself a set time to decide, then decide.'],
      ['The answer is already within you. Give yourself a quiet moment and listen before deciding.', 'The picture is unclear and information is missing. Do not decide until it is clearer.'],
      ['A decision that brings harmony and mutual benefit is the right one. Trust it.', 'Others\' influence or the wish to please. Choose what suits you.'],
      ['This is a decisive choice that changes direction. It may be hard, but it gives a new start.', 'Avoiding the decision only postpones it. A choice you do not make is still a choice.']
    ]
  },
  verdict: {
    love: ['The cards ask for gentleness and patience: in matters of the heart, think about what truly matters.', 'In love there is both light and question marks. Conversation and sincerity help smooth the differences.', 'In love the cards are favourable: let feelings flow and stay open.'],
    work: ['At work there may be tension or doubt. Think through your steps and do not take difficulty as punishment.', 'At work there are both chances and obstacles. Stay flexible and direct your energy to what matters most.', 'The cards support you at work: act with confidence, success is near.'],
    money: ['In money matters the cards urge caution: do not risk your last reserve and put your savings in order.', 'In finances there are chances, and things to watch. A plan and moderation will bring peace.', 'The financial trend is good: opportunities grow if you act thoughtfully.'],
    health: ['The cards remind you to rest and not ignore tiredness. If something worries you, see a doctor. Tarot is not medical advice.', 'Wellbeing varies: listen to your body, find your own rhythm and do not compare yourself with others. Tarot is not medical advice.', 'The cards show support for strength and recovery. Keep caring for yourself gently. Tarot is not medical advice.'],
    family: ['In the family, patience and understanding are needed. Sometimes silence and a kind word change a lot.', 'There is both warmth and disagreement at home. An open talk will help.', 'In the family the cards bring warmth and closeness. Spend time together and the bonds will grow.'],
    friend: ['A friendship may drift or disappoint. Seek an honest conversation and protect yourself.', 'There is both closeness and questions in friendship. The ones who truly matter will stay.', 'In friendship the cards are warm: good company, joy and support are near.'],
    growth: ['The growth path asks for patience now. Difficulty is a lesson, not a verdict.', 'Growth has both light and shadow. Let yourself learn gradually.', 'In growth the cards inspire: you are on a good path, keep going.'],
    choice: ['On this choice the cards ask you not to rush and to think about consequences. Trust your wisdom, not your fear.', 'Both sides of the choice have pluses and minuses. Choose what you can live with in peace.', 'On this choice the cards show a favourable direction. Trust yourself and act.']
  },
  general: ['Overall, the cards invite you to notice what life is trying to tell you right now.'],
  yes: ['The answer leans towards yes: the cards support the direction you have in mind.', 'The answer is not clear-cut. A lot depends on your own actions and how honestly you assess the situation.', 'The answer for now leans towards no, or not yet. The cards suggest you do not rush and review your plan.'],
  actLead: 'For action, the cards suggest:',
  act: ['act with heart and courage, yet gently with yourself and others', 'say clearly what you want and talk about it honestly', 'move forward in small steps and trust proven methods', 'use your energy and initiative without scattering them', 'take the first step instead of waiting for the perfect moment', 'give yourself quiet time and listen to your inner voice before you act', 'hold on to what gives you joy and gratitude', 'accept change and let go of what no longer works'],
  whenLead: 'About timing:',
  when: ['in matters of feeling it may happen within a few months, as feelings ripen', 'change is near, within a few weeks, when news or a conversation arrives', 'change comes slowly, over a season or half a year, with patience', 'very soon, within days or weeks, once you take action', 'it depends on your readiness: when you take the first step'],
  suitDom: ['Many Cups: feelings and relationships are the heart of this question.', 'Many Swords: thoughts, words and clarity matter most in this question.', 'Many Pentacles: practical matters, security and results matter most in this question.', 'Many Wands: energy, will and action matter most in this question.'],
  majorDom: 'Many Major Arcana: the question touches an important stage of life, and events are not random.'
};
