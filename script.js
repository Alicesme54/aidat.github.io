const daireler = [
    { daire: 1, isim: "Daire 1", aidat: 750, odendi: false },
    { daire: 2, isim: "Daire 2", aidat: 750, odendi: false },
    { daire: 3, isim: "Daire 3", aidat: 750, odendi: false },
    { daire: 4, isim: "Daire 4", aidat: 750, odendi: false },
    { daire: 5, isim: "Daire 5", aidat: 750, odendi: false },
    { daire: 6, isim: "Daire 6", aidat: 750, odendi: false },
    { daire: 7, isim: "Daire 7", aidat: 750, odendi: false },
    { daire: 8, isim: "Daire 8", aidat: 750, odendi: false },
    { daire: 9, isim: "Daire 9", aidat: 750, odendi: false },
    { daire: 10, isim: "Daire 10", aidat: 750, odendi: false },
    { daire: 11, isim: "Daire 11", aidat: 750, odendi: false },
    { daire: 12, isim: "Daire 12", aidat: 750, odendi: false }
];

function yukle() {
    const kayit = localStorage.getItem("aidat");
    if (kayit) {
        return JSON.parse(kayit);
    }
    return daireler;
}

let veri = yukle();

function kaydet() {
    localStorage.setItem("aidat", JSON.stringify(veri));
}

function tabloCiz() {
    const tablo = document.getElementById("aidatTablo");
    tablo.innerHTML = "";

    veri.forEach((d, i) => {
        const satir = document.createElement("tr");

        satir.innerHTML = `
            <td>${d.daire}</td>
            <td>${d.isim}</td>
            <td>${d.aidat}</td>
            <td>${d.odendi ? "Ödendi" : "Ödenmedi"}</td>
            <td>
                <button onclick="durumDegistir(${i})">
                    ${d.odendi ? "Geri Al" : "Ödendi"}
                </button>
            </td>
        `;

        tablo.appendChild(satir);
    });
}

function durumDegistir(index) {
    veri[index].odendi = !veri[index].odendi;
    kaydet();
    tabloCiz();
}

tabloCiz();
