// The wordlist Word Forge plays with: common English words, 3 to 8 letters.
// Every pattern the game offers is checked against this list, so a pattern
// always has several words that fit it.
export const WORDS = [
  // Short everyday words
  'cat', 'dog', 'sun', 'run', 'fun', 'top', 'map', 'cup', 'box', 'egg', 'ant', 'bee',
  'pig', 'cow', 'hen', 'fox', 'owl', 'bat', 'rat', 'bug', 'bus', 'car', 'hat', 'pen',
  'red', 'blue', 'big', 'small', 'fast', 'slow', 'hot', 'cold', 'warm', 'cool', 'new',
  'old', 'good', 'bad', 'happy', 'sad', 'kind', 'brave', 'calm', 'wild', 'free', 'true',
  'love', 'hope', 'luck', 'star', 'moon', 'fire', 'wind', 'rain', 'snow', 'leaf', 'tree',
  'rock', 'sand', 'sea', 'lake', 'hill', 'road', 'town', 'home', 'door', 'wall', 'roof',
  'book', 'page', 'song', 'dance', 'game', 'play', 'ball', 'jump', 'swim', 'sing', 'read',
  'cook', 'bake', 'fish', 'bird', 'bear', 'wolf', 'lion', 'frog', 'duck', 'goat', 'sheep',
  // -ING words
  'running', 'jumping', 'singing', 'dancing', 'cooking', 'baking', 'fishing', 'reading',
  'playing', 'swimming', 'walking', 'talking', 'laughing', 'sleeping', 'working', 'making',
  'taking', 'giving', 'living', 'moving', 'coming', 'going', 'looking', 'feeling', 'asking',
  'helping', 'climbing', 'driving', 'sailing', 'hunting', 'growing', 'showing', 'calling',
  'morning', 'evening', 'spring', 'king', 'ring', 'wing', 'song', 'long', 'strong', 'young',
  // -ED words
  'walked', 'talked', 'jumped', 'played', 'worked', 'looked', 'helped', 'called', 'asked',
  'moved', 'lived', 'loved', 'liked', 'hoped', 'saved', 'turned', 'opened', 'closed',
  'started', 'ended', 'wanted', 'needed', 'used', 'tried', 'cried', 'smiled', 'laughed',
  'baked', 'cooked', 'washed', 'cleaned', 'painted', 'planted', 'visited', 'waited',
  // -ER / -OR words
  'baker', 'maker', 'singer', 'dancer', 'player', 'reader', 'writer', 'teacher', 'farmer',
  'driver', 'sailor', 'hunter', 'worker', 'helper', 'leader', 'winner', 'loser', 'runner',
  'jumper', 'swimmer', 'climber', 'keeper', 'better', 'faster', 'longer', 'stronger',
  'bigger', 'smaller', 'warmer', 'cooler', 'kinder', 'braver', 'older', 'newer', 'later',
  'singer', 'doctor', 'actor', 'author', 'mother', 'father', 'sister', 'brother', 'summer',
  'winter', 'water', 'river', 'flower', 'corner', 'number', 'letter', 'butter', 'silver',
  // -LY words
  'quickly', 'slowly', 'softly', 'gently', 'kindly', 'bravely', 'calmly', 'clearly',
  'really', 'nearly', 'barely', 'early', 'daily', 'weekly', 'only', 'lonely', 'lovely',
  'friendly', 'likely', 'wisely', 'safely', 'sadly', 'gladly', 'simply', 'quietly',
  // QU words
  'quick', 'quiet', 'queen', 'quest', 'quite', 'quote', 'square', 'quality', 'quarter',
  'question', 'squash', 'squeak', 'quilt', 'quill', 'quiz', 'equal', 'liquid', 'quietly',
  // CH words
  'chair', 'cheese', 'chicken', 'child', 'choice', 'church', 'cherry', 'chess', 'chest',
  'check', 'chase', 'cheap', 'cheer', 'chill', 'chips', 'chin', 'chop', 'watch', 'catch',
  'teach', 'reach', 'beach', 'peach', 'lunch', 'branch', 'march', 'search', 'touch',
  // SH words
  'ship', 'shop', 'shoe', 'fish', 'wish', 'wash', 'sharp', 'share', 'shine', 'shout',
  'short', 'should', 'shower', 'shadow', 'shell', 'sheep', 'sheet', 'shelf', 'shield',
  'push', 'rush', 'brush', 'fresh', 'crash', 'flash', 'smash', 'dish', 'bush', 'ash',
  // TH words
  'think', 'thank', 'three', 'thing', 'those', 'these', 'there', 'their', 'them', 'then',
  'thick', 'thin', 'thirst', 'thirty', 'thorn', 'thumb', 'thunder', 'theatre', 'truth',
  'north', 'south', 'mouth', 'tooth', 'teeth', 'bath', 'both', 'path', 'math', 'with',
  'earth', 'heart', 'worth', 'birth', 'health', 'wealth', 'month', 'cloth', 'smooth',
  // Double-letter words
  'letter', 'better', 'little', 'middle', 'apple', 'happy', 'silly', 'funny', 'sunny',
  'sorry', 'hello', 'yellow', 'pillow', 'follow', 'balloon', 'butter', 'button', 'bottom',
  'coffee', 'toffee', 'puzzle', 'muddle', 'rubble', 'bubble', 'giggle', 'wobble', 'double',
  'tunnel', 'funnel', 'barrel', 'carrot', 'parrot', 'rabbit', 'dinner', 'summer', 'hammer',
  'ladder', 'sudden', 'hidden', 'kitten', 'mitten', 'pattern', 'bottle', 'cattle', 'battle',
  'kettle', 'settle', 'little', 'bottle', 'people', 'little', 'bubble', 'needle', 'noodle',
  'poodle', 'beetle', 'candle', 'handle', 'saddle', 'paddle', 'riddle', 'meddle', 'fiddle',
  'middle', 'puddle', 'huddle', 'cuddle', 'muddle', 'goggle', 'struggle', 'juggle', 'snuggle',
  'pass', 'class', 'glass', 'grass', 'boss', 'kiss', 'miss', 'less', 'bless', 'dress',
  'press', 'cross', 'loss', 'toss', 'fuss', 'mess', 'guess', 'chess', 'stress', 'access',
  'ball', 'call', 'fall', 'wall', 'tall', 'small', 'hall', 'bell', 'well', 'tell', 'sell',
  'hill', 'will', 'still', 'fill', 'full', 'pull', 'bull', 'doll', 'roll', 'poll', 'mill',
  'ill', 'all', 'egg', 'add', 'odd', 'off', 'zoo', 'bee', 'see', 'fee', 'tree', 'free',
  'three', 'sleep', 'sheep', 'green', 'queen', 'seem', 'need', 'feed', 'seed', 'deed',
  'week', 'keep', 'deep', 'meet', 'feet', 'sweet', 'street', 'greet', 'fleet', 'sheet',
  'boot', 'moon', 'soon', 'food', 'good', 'wood', 'book', 'look', 'cook', 'took', 'room',
  'door', 'floor', 'poor', 'cool', 'pool', 'tool', 'school', 'choose', 'loose', 'goose',
  // Longer everyday words
  'garden', 'window', 'kitchen', 'market', 'bridge', 'castle', 'forest', 'desert', 'island',
  'planet', 'rocket', 'pencil', 'paper', 'purple', 'orange', 'silver', 'golden', 'marble',
  'circle', 'square', 'triangle', 'puzzle', 'secret', 'magic', 'music', 'picture', 'story',
  'animal', 'monkey', 'elephant', 'giraffe', 'tiger', 'zebra', 'rabbit', 'turtle', 'snake',
  'spider', 'butterfly', 'dragon', 'pirate', 'knight', 'wizard', 'village', 'journey',
  'morning', 'evening', 'tonight', 'always', 'never', 'sometimes', 'together', 'another',
  'between', 'because', 'through', 'around', 'under', 'over', 'again', 'about', 'above',
  'wonder', 'answer', 'question', 'problem', 'beautiful', 'wonderful', 'important', 'different',
  'possible', 'possible', 'family', 'friend', 'people', 'children', 'mother', 'father',
  'sister', 'brother', 'grandma', 'grandpa', 'teacher', 'student', 'doctor', 'farmer',
  'winter', 'summer', 'autumn', 'spring', 'season', 'weather', 'thunder', 'lightning',
  'rainbow', 'sunshine', 'midnight', 'sunset', 'sunrise', 'birthday', 'holiday', 'weekend',
  'breakfast', 'sandwich', 'chocolate', 'strawberry', 'popcorn', 'pancake', 'cupcake',
  'adventure', 'treasure', 'diamond', 'emerald', 'crystal', 'lantern', 'candle', 'blanket',
  'pillow', 'window', 'curtain', 'carpet', 'kitchen', 'bedroom', 'bathroom', 'backyard',
  'playground', 'basketball', 'football', 'baseball', 'volleyball', 'skateboard', 'bicycle',
  'airplane', 'helicopter', 'motorcycle', 'submarine', 'lighthouse', 'fireworks', 'campfire',
  'waterfall', 'mountain', 'volcano', 'earthquake', 'hurricane', 'tornado', 'blizzard',
];

export const WORD_SET = new Set(WORDS.map((w) => w.toUpperCase()));

/** True when the word is in the list. */
export function isWord(word) {
  return WORD_SET.has(word.toUpperCase());
}
