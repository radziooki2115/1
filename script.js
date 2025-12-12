const slide = document.getElementById("slide");
const nextBtn = document.getElementById("nextBtn");

let page = 0;

const slides = [
    "<h1>6 powodów dlaczego jesteś najlepszą osóbką ❤️</h1>",
    `1. Lubisz koniki, szczególnie fryzyjskie — ciemne jak noc, które są bardzo dostojnymi konikami.<br><br><input type='file' accept='image/*'>`,
    "2. Dajesz mi baaardzo dużo wsparcia. Kiedy mam gorszy dzień, jesteś promyczkiem słońca, który go rozjaśnia. Zawsze we mnie wierzysz — nawet gdy miałem gorszy trening i chciałem się poddać, Ty byłaś i wspierałaś mnie 🥰",
    "3. Masz przepiękne oczy — kiedy w nie spoglądam, czas zwalnia. Twoje oczka są jak najpiękniejszy szafir — skarb jak czarna perła dla Jacka Sparrowa 💙",
    "4. Jesteś szczerą, wrażliwą, ciepłą i radosną osobą. Jesteś chodzącym ideałem i to nie podlega dyskusji ❤️",
    "5. Masz swoją pasję i chcesz się w niej realizować. Marzysz o koniku, o zostaniu trenerką — trzymam kciuki, żebyś spełniła swoje plany. Dziękuję, że odpowiadasz na moje dziwaczne pytania o konikach ❤️",
    "6. Chcesz uszczęśliwiać innych — bardzo to w Tobie cenię. Jesteś panienką mroku, która zasługuje na wszystko, co najlepsze ❤️ Dziękuję, że jesteś sobą ❤️",
    "<h2>Chodź podpalić ze mną piekło, mała 🔥</h2>"
];

nextBtn.addEventListener("click", () => {
    page++;
    if (page >= slides.length) page = slides.length - 1;
    slide.innerHTML = slides[page];
});