export interface Quote {
  text: string;
  author: string;
}

export const quotes: Quote[] = [
  { text: 'The secret of getting ahead is getting started.', author: 'Mark Twain' },
  { text: 'Do what you can, with what you have, where you are.', author: 'Theodore Roosevelt' },
  { text: 'It does not matter how slowly you go as long as you do not stop.', author: 'Confucius' },
  { text: 'Believe you can and you\'re halfway there.', author: 'Theodore Roosevelt' },
  { text: 'You are enough, just as you are.', author: 'Meghan Markle' },
  { text: 'Small steps every day lead to big changes over time.', author: 'Unknown' },
  { text: 'Progress, not perfection.', author: 'Unknown' },
  { text: 'Be gentle with yourself. You are a child of the universe.', author: 'Max Ehrmann' },
  { text: 'Today is another chance to get it right.', author: 'Unknown' },
  { text: 'Nourish yourself in mind, body, and spirit.', author: 'Unknown' },
  { text: 'The present moment is the only moment available to us, and it is the door to all moments.', author: 'Thich Nhat Hanh' },
  { text: 'Almost everything will work again if you unplug it for a few minutes — including you.', author: 'Anne Lamott' },
  { text: 'You don\'t have to be perfect to be amazing.', author: 'Unknown' },
  { text: 'Rest is not idleness.', author: 'John Lubbock' },
  { text: 'Take care of your body. It\'s the only place you have to live.', author: 'Jim Rohn' },
  { text: 'In the middle of difficulty lies opportunity.', author: 'Albert Einstein' },
  { text: 'One day or day one. You decide.', author: 'Unknown' },
  { text: 'Focus on progress, not on perfection.', author: 'Unknown' },
  { text: 'What we do in life echoes in eternity.', author: 'Marcus Aurelius' },
  { text: 'You have power over your mind — not outside events. Realize this and you will find strength.', author: 'Marcus Aurelius' },
  { text: 'Do something today that your future self will thank you for.', author: 'Unknown' },
  { text: 'The only way to do great work is to love what you do.', author: 'Steve Jobs' },
  { text: 'Happiness is not something ready made. It comes from your own actions.', author: 'Dalai Lama' },
  { text: 'Every day is a new beginning. Take a deep breath and start again.', author: 'Unknown' },
  { text: 'You are braver than you believe, stronger than you seem, and smarter than you think.', author: 'A.A. Milne' },
  { text: 'Not all those who wander are lost.', author: 'J.R.R. Tolkien' },
  { text: 'Stars can\'t shine without darkness.', author: 'Unknown' },
  { text: 'It\'s okay to not be okay.', author: 'Unknown' },
  { text: 'Life is tough, but so are you.', author: 'Unknown' },
  { text: 'Your only limit is your mind.', author: 'Unknown' },
  { text: 'Sip slowly, breathe deeply, live gently.', author: 'Unknown' },
  { text: 'Every morning we are born again. What we do today is what matters most.', author: 'Buddha' },
  { text: 'The quieter you become, the more you are able to hear.', author: 'Rumi' },
  { text: 'Plant good seeds and good things will grow.', author: 'Unknown' },
  { text: 'Be the energy you want to attract.', author: 'Unknown' },
  { text: 'Growth is uncomfortable. So is staying the same.', author: 'Unknown' },
  { text: 'You are allowed to be both a masterpiece and a work in progress.', author: 'Sophia Bush' },
  { text: 'Embrace the glorious mess that you are.', author: 'Elizabeth Gilbert' },
  { text: 'Invest in yourself. Your career is the engine of your wealth.', author: 'Paul Clitheroe' },
  { text: 'Simplicity is the ultimate sophistication.', author: 'Leonardo da Vinci' },
  { text: 'In any given moment we have two options: to step forward into growth or step back into safety.', author: 'Abraham Maslow' },
  { text: 'Your present circumstances don\'t determine where you can go; they merely determine where you start.', author: 'Nido Qubein' },
  { text: 'Stop wearing your wishbone where your backbone ought to be.', author: 'Elizabeth Gilbert' },
  { text: 'The beginning is the most important part of the work.', author: 'Plato' },
  { text: 'Act as if what you do makes a difference. It does.', author: 'William James' },
  { text: 'Success is not final, failure is not fatal: it is the courage to continue that counts.', author: 'Winston Churchill' },
  { text: 'Wherever you go, go with all your heart.', author: 'Confucius' },
  { text: 'The only impossible journey is the one you never begin.', author: 'Tony Robbins' },
  { text: 'You don\'t have to be great to start, but you have to start to be great.', author: 'Zig Ziglar' },
  { text: 'Make each day your masterpiece.', author: 'John Wooden' },
];

export function getDailyQuote(): Quote {
  const today = new Date();
  const start = new Date(today.getFullYear(), 0, 0);
  const diff = today.getTime() - start.getTime();
  const dayOfYear = Math.floor(diff / 86400000);
  return quotes[dayOfYear % quotes.length];
}
