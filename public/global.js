// spoiler function
function spoiler(no){
    document.getElementById("spoiler" + no).style.fontFamily="var(--font)";
    document.getElementById("spoiler" + no).style.color="red";
    document.getElementById("spoiler" + no).style.backgroundColor="rgba(0, 0, 0, 0)";
    document.getElementById("spoiler" + no).style.cursor="text";
}

// random review function
const reviews = ["2026/rhythm-tengoku", "2026/locoroco", "2026/parappa-the-rapper", "2026/miitopia", "2026/snipperclips",
               "2026/smash-bros-brawl", "2026/katamari-damacy", "2026/gitaroo-man", "2026/tangle-tower", "2026/tomodachi-life-ltd",
               "2026/mermaid-mask", "2026/rhythm-heaven-groove", "2026/we-love-katamari", "2026/parappa-the-rapper-2", "2026/wii-sports",
                "2026/scribblenauts-unlimited", "2026/wobbledogs", "2026/uncanny-cat-golf", "2026/twd-season-1", "paper-mario-color-splash",
                "2026/twd-season-2", "2026/the-elephant-collection", "2026/endacopia", "2026/twd-michonne", "2026/undertale"];

function randomReview(){
    window.open("https://irrelevantreviews.neocities.org/reviews/" + reviews[Math.floor(Math.random() * reviews.length)]);
}

// sourced by self function
function self(){
    window.alert("My source? Well, I made it myself! With a box of scraps in a cave!")
}

// icons
function mature(topics){
    window.alert("This review mentions a few topics that can make some people uncomfortable. These topics include: " + topics + ".")
}
function remaster(game){
  window.alert("This is a review of a games's remaster, meaning there may be some differences between the version the review is referring to and the original version of the game.\n\nThis review covers the remaster: " + game)
}
function emulated(emulator, platform){
  window.alert("This game was played on an emulator.\n\nUsed emulator: " + emulator + " for " + platform + ".")
}
function translated(lang1, lang2, name){
  window.alert("This game was only available in " + lang1 + ", meaning an unoffical " + lang2 + " fan translation was used in the making of this review.\n\nUsed hack: " + name + ".")
}

// themes
function switchTheme(theme) {
    document.querySelector('body').setAttribute('data-theme', theme);
}
function saveTheme(theme) {
  localStorage.setItem('theme', theme)
}

function loadTheme(theme) {
  return localStorage.getItem('theme')
}

function setTheme(theme) {
  document
    .querySelector('body')
    .setAttribute('data-theme', theme)
}

function switchTheme(theme) {
  setTheme(theme)
  saveTheme(theme)
}

const theme = loadTheme()
setTheme(theme)

// fonts
function switchFont(font) {
    document.querySelector('body').setAttribute('data-font', font);
}
function saveFont(font) {
  localStorage.setItem('font', font)
}

function loadFont(font) {
  return localStorage.getItem('font')
}

function setFont(font) {
  document
    .querySelector('body')
    .setAttribute('data-font', font)
}

function switchFont(font) {
  setFont(font)
  saveFont(font)
}

const font = loadFont()
setFont(font)

// modal 
function hide(){
  document.getElementById("myModal").style.display="none"
}

function modal(){
  document.getElementById("myModal").style.display="block"
  document.getElementById("img01").src=event.currentTarget.src
  document.getElementById("modalLink").href=event.currentTarget.src
  document.getElementById("caption").innerHTML=event.currentTarget.alt
}