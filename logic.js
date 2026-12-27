export const bucketOf = r => r <= 5 ? '0-5' : r <= 10 ? '6-10' : '11+';
export const points = (guess, runs) => { const B=['0-5','6-10','11+'], d=Math.abs(B.indexOf(guess)-B.indexOf(bucketOf(runs))); return d===0?10:d===1?3:0; };
export const nextOver = (last, done) => !last ? {innings:1,over:1} : done || last.over>=20 ? {innings:last.innings+1,over:1} : {innings:last.innings,over:last.over+1};
// every number in generated text must come from the ball itself
export const grounded = (text, ball) => (text.match(/\d+/g)||[]).every(n => [ball.runs,ball.over,ball.ball].map(String).includes(n));
