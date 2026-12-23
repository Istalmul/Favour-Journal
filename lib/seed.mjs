// First content. Everything written in Favour's voice starts as a draft: it is a starting point
// for Favour to correct and make true, and it is not public until Favour publishes it.
const p = s => s.trim().split(/\n\s*\n/).map(b => { b = b.trim().replace(/\n/g, ' ');
  if (b.startsWith('## ')) return `<h2>${b.slice(3)}</h2>`;
  if (b.startsWith('> ')) return `<blockquote>${b.slice(2)}</blockquote>`;
  if (b.startsWith('| ')) return `<aside>${b.slice(2)}</aside>`;
  return `<p>${b.replace(/\*(.+?)\*/g, '<em>$1</em>')}</p>`; }).join('');

const essays = [
{ slug: 'i-am-more-than-the-things-i-do', title: 'I Am More Than the Things I Do', featured: true,
  dek: 'On identity, purpose and the freedom to be more than one description.',
  category: 'life-and-becoming', series: 'unlearning', kind: 'personal', tags: ['identity', 'purpose', 'rest'],
  body: p(`
There is a question that arrives early in almost every conversation between strangers. It comes after the names and before anything interesting: *so, what do you do?*

It is a kind question, usually. It is an attempt to find a handle on a person. And I have a handful of answers ready. I am a medical student. I am a writer. I run a business. I speak up for things I care about. I can pick whichever one suits the room, watch the other person nod, and feel the conversation settle into its groove.

But I have started to notice what happens just after I answer. A small door closes. The person now knows where to put me, and some part of me agrees to stay there.

## The convenience of one word

One-word descriptions are useful. A hospital needs to know who the doctor is. A client needs to know who is responsible for the work. Nobody wants to stand at a reception desk and hear about the many layers of the human soul.

| A title tells people what they can ask you for. It was never meant to tell them who you are.

The trouble begins when we take the word home with us. When the thing we do for part of the day becomes the explanation for the whole of us, we begin to edit. The medical student wonders whether she is allowed to care this much about poetry. The entrepreneur feels faintly guilty about an afternoon that produced nothing. The person everyone calls strong does not know how to say, plainly, that today was hard.

None of this is forced on us. That is what makes it difficult to see. We are praised for being consistent, so we become consistent. We are rewarded for being useful, so we become useful. Then one day somebody asks what we enjoy, and we answer with something we are good at.

## What is left when the work stops

Here is the test I find uncomfortable, and therefore probably worth taking. Imagine that everything you do is taken away for a year. No course, no job, no projects, no one depending on you to deliver anything. You are fed and safe. Nobody is disappointed in you.

Who is in the room?

If the honest answer is *I am not sure*, I do not think that is a failure. I think it is information. It means that a great deal of care has gone into building the things you do and rather less into meeting the person who does them.

I am still working on my own answer. What I have so far is a short and unimpressive list. I am someone who asks one question too many. I like to understand how things work, whether the thing is a body, a business or a friendship. I believe that I was made by God on purpose, and that this was true before I had achieved anything at all. I notice people who are standing slightly outside the circle.

> Not one of those would fit on a certificate. All of them would survive the year.

## Achievement is a lovely guest and a poor landlord

I want to be careful here, because there is a lazy version of this argument that says ambition is shallow and titles are meaningless. I do not believe that. I want to be excellent. I would like my work to matter to somebody. Being trained to look after people is a serious thing, and I hope I never speak of it lightly.

But there is a difference between something you carry and something that carries you. When achievement is a guest, you can enjoy its company, be proud of it, and introduce it to your friends. When it becomes the landlord, you live in constant fear of being put out. One bad result and you do not only feel that you did poorly. You feel that you *are* less.

| Ask of any praise: if this were taken back tomorrow, what would I still know about myself?

That is a heavy thing to hang on an exam, a sale or a job. It is too heavy for the exam, and it is much too heavy for you.

## Permission to be several things

What would it look like to live as more than one description? I suspect it looks quite ordinary. It looks like keeping an interest that has no strategy behind it. It looks like letting people know you in more than one setting, so that someone who respects your work has also heard you laugh at something silly. It looks like resting before you have earned it, because rest was never supposed to be a wage.

It also asks something of how we treat each other. If I do not want to be reduced to a word, then I have to stop doing it to other people. The quiet colleague is more than quiet. The difficult relative is more than difficult. The patient in the bed was somebody's favourite teacher, or a terrible singer, or both. We could ask better questions. *What has had your attention lately? What are you learning? What made you laugh this week?*

This journal is partly my own experiment in that direction. I could have started a medical blog, or a faith blog, or one about building a business. Each would have been easier to explain. But I would have had to leave most of myself outside the door every time I sat down to write, and I have done enough of that.

So you will find several of me here. I hope that you will feel free to bring several of you.

And the next time someone asks what I do, I will still answer. It is a kind question. I will just try to remember, while I am answering, that it is a smaller question than it sounds.
`) },
{ slug: 'we-need-to-learn-how-to-think-again', title: 'We Need to Learn How to Think Again',
  dek: 'We have never had more opinions within reach. That may be exactly why it is so hard to form one.',
  category: 'ideas-and-society', series: 'consider-this', kind: 'opinion', tags: ['critical thinking', 'education', 'culture'],
  body: p(`
Something happens in the news. Within minutes there are a hundred positions on it, neatly worded and ready to wear. You scroll, you find the one that sounds most like the sort of person you want to be, and you put it on. It fits well enough. By evening you are defending it.

At no point in that sequence did anybody have to think.

I say *anybody*, but I mean me as well. I have caught myself holding an opinion with great confidence and then, when asked a simple follow-up question, discovering that there was nothing underneath it. I had not reached a conclusion. I had picked one up.

## Reacting feels like thinking

Reacting and thinking are easy to confuse because they feel alike from the inside. Both are busy. Both produce sentences. The difference is what they do with discomfort. A reaction wants the discomfort gone, so it runs to the nearest answer. Thinking is willing to sit beside the discomfort for a while and ask what it is made of.

| The quickest answer is often the one we arrived with.

That sitting is not glamorous. It looks like saying *I don't know yet* in a room where everyone else seems to know. It looks like reading the whole article, including the paragraph that spoils your argument. It takes longer, and very little in our days is designed to give us longer.

## Were we ever taught?

It would be easy to blame our phones, and they deserve some of it. But I think the habit starts earlier, and in more respectable places.

Many of us went through years of school being rewarded for the right answer and hardly ever for a good question. We learnt to find what the examiner wanted and to hand it back in the examiner's own words. It is a useful skill. It will get you through a great many doors. But a person can become very good at it without once being asked, *and what do you make of this?*

In a good number of homes, too, a child's *why* is heard as rudeness. I understand where that comes from. Respect matters, and there are days when a tired parent simply needs the shoes to be put on. Still, a child who learns that questions are dangerous will grow into an adult who distrusts them, in themselves and in everybody else.

> We cannot spend twenty years teaching people not to ask, and then wonder why they believe whatever they are forwarded.

## What thinking might look like

I do not have a programme to offer. I have a few practices that I am trying to keep, imperfectly.

The first is to ask how I know. Not in a grand way. Just: did I read this, or see a headline about it? Did it come from someone who would know, or someone who was merely certain?

The second is to put the other side's case in words that the other side would accept. If I can only describe a view as foolish or wicked, then I have not understood it yet. I may still reject it when I do. But I will be rejecting the real thing and not a puppet of it.

| Try it with someone you love and disagree with. It is harder there, and it matters more.

The third is to notice when I am enjoying being right. It is a pleasant feeling and a poor compass. Some of my worst reasoning has been done in its company.

And the last is to leave room to change my mind without treating it as a humiliation. We have made this terribly expensive. We dig up what people said years ago and hold it beside what they say now, as if growth were a kind of fraud. If we want people to think, we have to let them arrive somewhere different from where they set off.

## Certainty and conviction

None of this means that every question must stay open for ever, or that all opinions are equally good. They are not. Some things are true, some things are cruel, and a person who can never come to a conclusion is not being thoughtful. They are only being careful with themselves.

I hold convictions, some of them deep ones. But I would like to hold them the way you hold something you have examined, knowing its weight and where the handle is, and not the way you clutch something you are afraid will be taken away.

So here is a small proposal. The next time an opinion arrives ready-made, leave it on the table for a day. Walk around it. Ask it one honest question. If it is any good, it will still be there tomorrow, and by then it might actually be yours.
`) },
{ slug: 'medicine-should-never-make-us-forget-humanity', title: 'Medicine Should Never Make Us Forget Humanity',
  dek: 'There is a person in the bed. It sounds too obvious to say, which is why we must keep saying it.',
  category: 'health-and-humanity', series: 'the-human-side', kind: 'opinion', tags: ['medicine', 'patient care', 'empathy'],
  body: p(`
Medicine has its own language, and learning it is a kind of thrill. One day a word is a wall of syllables. A few weeks later it opens, and you can see right through it to the organ, the process, the thing going wrong. You begin to hear differently. You begin to belong.

What nobody can quite prepare you for is how much that language can hide.

*The appendicitis in bed four.* It is quick and accurate, and everyone on the team knows what it means. But there is no appendicitis in bed four. There is a person in bed four, who is frightened, and who has been trying to work out who will collect the children.

## Why the distance exists

I want to be fair to the distance, because it is there for a reason. A surgeon cannot weep over every incision. Someone running from one emergency to the next needs shorthand. If the people who care for us felt everything at full strength all day long, they would not last a month, and we need them to last.

| Distance can protect the carer. It must not become a place to hide from the person being cared for.

So some of it is necessary. The danger is that it does not stay where we put it. It is meant to be a coat, worn for the work and hung up afterwards. Left on too long, it starts to feel like skin.

It rarely happens through cruelty. It happens through tiredness, through queues that never get shorter, through too few hands and too little sleep. It happens in small, forgivable steps. You stop introducing yourself. You talk over the bed to a colleague. You explain a thing once, quickly, and take a nod for understanding. Any one of these is nothing. Together they teach someone that they have become a task.

## The other side of the curtain

Think of the last time you were a patient, or sat beside one. You probably remember surprisingly little of what was said about the illness. You remember who sat down. You remember who looked at you while they spoke, and who looked at the file.

To be ill is to lose a number of things at once. You lose your own clothes, your routine, your privacy and your say over when you eat or sleep. Strangers ask you intimate questions and write down the answers. In the middle of all that, being called by your name is not a courtesy. It is a rope.

> Dignity is not something we add to treatment when there is time. It is part of what the treatment is for.

This matters to how well care works, too, and not only to how pleasant it feels. A person who feels judged will leave out the detail that would have explained everything. A person who is too intimidated to say *I didn't understand that* will go home and guess. I think of women who were told that their pain was normal so many times that they stopped mentioning it. Listening is not the soft part of medicine, sitting politely beside the real work. A great deal of the real work depends on it.

## Small things, done on purpose

I am a student. I have far more to learn than to teach, and I know that it is easier to write this at a desk than to live it at the end of a long shift. So I offer the following as promises to myself, and not as advice to people who have been doing this for longer than I have been studying it.

I would like to say my name and ask for theirs. I would like to sit, when there is a chair. I would like to ask what is worrying them most, since it may not be the thing that is worrying me. I would like to explain things in words that do not need a second explanation, and to say *I don't know, but I will find out* when that is the truth.

| None of these needs new equipment.

And I would like to be told when I stop. That is perhaps the most important one. Nobody notices the coat turning into skin. Somebody else has to point it out, and we have to be the sort of people who can bear to hear it.

## Who cares for the carers

It would be dishonest to put all of this on the shoulders of individual doctors and nurses. Kindness is a choice, but it is much easier to choose when you have slept, when the ward is properly staffed and when the drugs you prescribe are actually on the shelf. If we want humane care, we have to be willing to build humane places to give it, and to treat the people who work in them as human as well.

Still, systems are slow, and there is a patient in front of someone right now. Whatever else is missing in that moment, it remains possible to see them.

I chose medicine because I was fascinated by the body. I hope I stay in it because I never got used to the person.
`) },
];

const notes = [
{ slug: 'on-reading-slowly', title: 'On reading slowly', category: 'ideas-and-society', tags: ['reading'],
  body: p(`
There is a particular guilt in closing a good book after four pages. It feels like giving up. But some pages are not meant to be got through. They are meant to be put down so that you can look out of the window for a while and let the sentence finish what it was doing.

We count books now. We set targets for the year and share the total at the end of it. I have done it, and I understand the pleasure. I only notice that nobody ever asks how many books counted *me*: how many changed the way I spoke to someone the next morning.

So I am trying to read as though nobody will ask. Fewer pages, with a pencil nearby, and a willingness to go back to the top of the paragraph when I realise that my eyes were moving and I was not. It is slower, and I am finding that I remember more of it. I am also finding that the window has quite a lot to say.
`) },
{ slug: 'the-word-just', title: 'The word “just”', category: 'life-and-becoming', tags: ['language', 'confidence'],
  body: p(`
I have been watching the word *just* in my messages. *I just wanted to ask. It's just a thought. I'm just checking in.*

It is such a small word, and it does such a lot of bowing. It walks into the room ahead of the sentence and apologises for it. It says that what follows is not very important, and neither, perhaps, is the person sending it.

I do not want to become someone who is never gentle. Softness is not the problem. But there is a softness that is offered to another person, and there is a kind that is really a flinch, and I would like to know which one I am using.

So now I write the message, look for the word, and take it out. *I wanted to ask. It's a thought. I'm checking in.* Nothing terrible has happened. The sentences stand there perfectly well on their own feet. I am hoping to learn from them.
`) },
{ slug: 'a-prayer-with-no-requests', title: 'A prayer with no requests', category: 'faith-and-purpose', tags: ['prayer', 'gratitude'],
  body: p(`
Most of my prayers have a shopping list folded inside them. I do not think that God minds. A child who only ever asks is still a child who knows where to come.

But it struck me that I would not enjoy a friendship made entirely of requests, however politely they were put. I would begin to wonder whether my friend liked my company or only my cupboards.

So I would like to try, now and then, a prayer with no requests in it. No list, no deadline, no *and also*. Only a few minutes of keeping company, and thanks for things that I would normally walk past: the light on the wall in the evening, water that runs when I turn the tap, the person who asked how I was and waited for the answer.

I expect it to be harder than it sounds. I expect to reach for the list. Perhaps noticing the reach is where the prayer begins.
`) },
];

const later = [
  ['The Quiet Pressure to Have Life Figured Out', 'life-and-becoming', 'unlearning', 'opinion'],
  ['The Beauty of Being a Beginner', 'life-and-becoming', 'notes-from-the-journey', 'personal'],
  ['Ambition Is Good. But What Is It Costing You?', 'work-and-leadership', 'consider-this', 'opinion'],
  ['You Can Be a Good Person and Still Need Boundaries', 'life-and-becoming', 'unlearning', 'opinion'],
  ['What Are We Really Teaching the Next Generation?', 'ideas-and-society', 'consider-this', 'opinion'],
  ['The Difference Between Being Seen and Being Known', 'experiences-and-reflections', 'the-human-side', 'personal'],
  ['Faith Is Not an Excuse to Stop Thinking', 'faith-and-purpose', 'the-other-perspective', 'opinion'],
  ['Building Something Before You Feel Ready', 'work-and-leadership', 'notes-from-the-journey', 'personal'],
  ['Perhaps We Are All Still Becoming', 'experiences-and-reflections', 'notes-from-the-journey', 'personal'],
];
const base = { dek: '', series: '', tags: [], kind: 'personal', status: 'draft', coming: false, featured: false, cover: '', coverAlt: '', author: 'Favour Oshodin', published: '', body: '' };

export const pages = [
{ slug: 'welcome', title: 'Welcome to The Favour Journal', body: p(`
Life is full of stories, questions, lessons and experiences worth paying attention to.

Some teach us. Some challenge us. Some change the way we see ourselves, other people and the world around us.

The Favour Journal is my little corner of the internet where I bring these things together.

Here, I write about life, identity, faith, health, relationships, ambition, leadership, society and everything in between.

Sometimes, you will find personal stories. Other times, thoughtful opinions, lessons, interesting ideas or conversations that deserve more attention.

My hope is that something you read here makes you pause, smile, reflect, learn something new or see an ordinary thing differently.

This is a space for curiosity, growth and meaningful expression.

I’m glad you’re here.`) },
{ slug: 'about', title: 'A little about Favour', body: p(`
Hello, I’m Favour Oshodin.

I’m a writer, medical student, entrepreneur, advocate and, above all, a person who enjoys learning, observing, questioning and exploring the many dimensions of life.

My interests extend across medicine, women’s health, faith, creativity, leadership, entrepreneurship, human development and the experiences that shape who we become.

Over time, I have come to appreciate that no individual is defined by a single role, achievement, interest or experience. There are many layers to every person, and I find joy in exploring those layers through writing.

The Favour Journal is an expression of that curiosity.

It is where I bring together my thoughts, experiences, lessons, observations and perspectives. Some entries will reflect things I have lived through; others will explore ideas I have encountered, questions I am considering or subjects I believe deserve greater attention.

I don’t claim to have everything figured out. I’m learning, growing, changing my mind and discovering new things along the way.

And perhaps that is part of the beauty of it all.

I believe life should be lived with curiosity, purpose, compassion and a willingness to keep becoming.

Thank you for being part of this journey.`) },
{ slug: 'privacy', title: 'Privacy', body: p(`
This page explains what The Favour Journal keeps about you and why. It is short because the journal keeps very little.

## If you only read

You can read everything here without giving your name or an account. The journal does not use advertising or tracking cookies. If visitor statistics are switched on, they count page views without cookies and without building a profile of you.

## If you subscribe

Your email address is kept so that Letters from Favour can be sent to you. You will be asked to confirm it first. Every letter has an unsubscribe link, and using it deletes your address from the list.

## If you write

Your name, email address and message are kept so that Favour can read them and reply. They are deleted on request.

## Who else is involved

The website is hosted by Cloudflare, which processes technical details such as IP addresses to deliver pages and keep the site secure. Letters are delivered by an email service, Resend. Typefaces are loaded from Google Fonts. Your details are never sold or passed on for marketing.

## Your choices

You can ask to see, correct or delete anything held about you by using the contact page.`) },
];
export const posts = [
  ...essays.map(e => ({ ...base, type: 'essay', ...e })),
  ...notes.map(e => ({ ...base, type: 'note', series: 'in-the-margins', ...e })),
  ...later.map(([title, category, series, kind]) => ({ ...base, type: 'essay', title, category, series, kind, coming: true,
    slug: title.toLowerCase().replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '') })),
];
