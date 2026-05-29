




function book(sequence, Name, Author, type, content, id, thumbnail) {

    this.name = Name;
    this.author = Author;
    this.type = type;
    this.content = content;
    this.id = id;
    this.thumbnail = thumbnail;
    this.sequence = sequence;

    let btn = document.createElement("button");
    

    btn.id = this.id;

    btn.innerText =
        `Name: ${this.name}\nAuthor: ${this.author}\nCategory: ${this.type}`;

    document.body.appendChild(btn);

    console.log(this.id);

    btn.addEventListener("click", function () {

        callingbro(this.id);

    });

}



const mainpage = async () => {

    console.log("Started");

    const response = await fetch("./books.json");

    console.log("Response received");

    const data = await response.json();

    console.log("Data received");

    for (let i = 0; i < 30; i++) {

        const currentBook = data.results[i];
        

        new book(
            i,
            currentBook.title,
            currentBook.authors?.[0]?.name || "Unknown Author",
            currentBook.subjects?.[0] || "Unknown Category",
            currentBook.formats["text/plain; charset=utf-8"],
            currentBook.id,
            currentBook.formats["image/jpeg"]
        );

    }

}


function callingbro(id) {

    localStorage.setItem("bookIndex", id);
    

    window.location.href = "page2.html";

} 
if (window.location.pathname.includes("index.html")) {
    mainpage();
}
