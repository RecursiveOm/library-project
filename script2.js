async function loadBook() {

    let id = localStorage.getItem("bookIndex");

    const response = await fetch("./books.json");
    const data = await response.json();

    const selectedBook = data.results.find(
        book => book.id == id
    );

    if (!selectedBook) return;

    document.querySelector("#startingdiv").innerText =
        selectedBook.title;

    document.querySelector("#details").innerText =
`${selectedBook.title}
By ${selectedBook.authors?.[0]?.name || "Unknown"}

Language: ${selectedBook.languages?.[0] || "Unknown"}
Downloads: ${selectedBook.download_count}`;

    const bookResponse = await fetch("./one.txt");
    const bookText = await bookResponse.text();

    document.querySelector("#booktest").innerText =
        bookText;
}

loadBook();