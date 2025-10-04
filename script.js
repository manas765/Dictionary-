const input = document.querySelector('input');
const btn = document.querySelector('button');
const dictionary = document.querySelector('.dictionary-app');

// Fetch dictionary data for the given word
async function dictionaryFn(word) {
  try {
    const res = await fetch(`https://api.dictionaryapi.dev/api/v2/entries/en/${word}`);
    if (!res.ok) throw new Error('Word not found');
    const json = await res.json();
    return json[0]; // Return the first entry
  } catch (error) {
    console.error(error);
    return null;
  }
}

// Handle button click to fetch and display dictionary card
btn.addEventListener('click', fetchAndCreateCard);

async function fetchAndCreateCard() {
  const word = input.value.trim();
  if (!word) {
    alert('Please enter a word');
    return;
  }

  const data = await dictionaryFn(word);

  if (!data) {
    dictionary.innerHTML = `<div class="card"><p>Sorry, no results found for "<strong>${word}</strong>".</p></div>`;
    return;
  }

  const partOfSpeechArray = data.meanings?.map(m => m.partOfSpeech) || [];

  const phoneticText = data.phonetic || data.phonetics?.[0]?.text || 'N/A';
  const audioSource = data.phonetics?.find(p => p.audio)?.audio || '';

  const firstMeaning = data.meanings?.[0];
  const secondMeaning = data.meanings?.[1];

  const definition = firstMeaning?.definitions?.[0]?.definition || 'N/A';
  const example = secondMeaning?.definitions?.[0]?.example || firstMeaning?.definitions?.[0]?.example || 'N/A';

 dictionary.innerHTML = `
  <div class="card">
    <div class="property">
      <span>Word: </span>
      <span>${data.word}</span>
    </div>
    <div class="property">
      <span>Phonetics: </span>
      <span>${phoneticText}</span>
    </div>
    <div class="property">
      <span>Audio: </span>
      ${audioSource ? `<audio controls src="${audioSource}"></audio>` : '<span>N/A</span>'}
    </div>
    <div class="property">
      <span>Definition: </span>
      <span>${definition}</span>
    </div>
    <div class="property">
      <span>Example: </span>
      <span>${example}</span>
    </div>
    <div class="property">
      <span>Parts of Speech: </span>
      <span>${partOfSpeechArray.join(', ') || 'N/A'}</span>
    </div>
  </div>
`;

}
