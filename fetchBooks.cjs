const fs = require('fs');
const https = require('https');

https.get('https://openlibrary.org/search.json?q=classic+literature&fields=title,author_name,isbn,cover_i,first_sentence&limit=150', (res) => {
  let data = '';
  res.on('data', chunk => data += chunk);
  res.on('end', () => {
    const parsed = JSON.parse(data);
    const books = [];
    let id = 6;
    for (const doc of parsed.docs) {
      if (doc.isbn && doc.isbn.length > 0 && doc.author_name && doc.title && doc.cover_i) {
        // Find a 13-digit ISBN if possible, else use the first one
        let isbn = doc.isbn.find(i => i.length === 13) || doc.isbn[0];
        books.push({
          id: id++,
          title: doc.title,
          author: doc.author_name[0],
          price: Math.floor(Math.random() * 20000) + 15000,
          isbn: isbn,
          image: `https://covers.openlibrary.org/b/id/${doc.cover_i}-L.jpg`,
          description: doc.first_sentence ? doc.first_sentence[0] : `A classic literary work by ${doc.author_name[0]}.`
        });
      }
      if (books.length >= 100) break;
    }
    
    // Read existing books
    const existingBooks = [
      {
        id: 1,
        title: 'Things Fall Apart',
        author: 'Chinua Achebe',
        price: 35000,
        isbn: '9780385474542',
        image: 'https://covers.openlibrary.org/b/isbn/9780385474542-L.jpg',
        description: 'A classic novel about the tragic fall of the hero Okonkwo and the Igbo culture.'
      },
      {
        id: 2,
        title: 'Cry, the Beloved Country',
        author: 'Alan Paton',
        price: 35000,
        isbn: '9780743262170',
        image: 'https://covers.openlibrary.org/b/isbn/9780743262170-L.jpg',
        description: "A deeply moving story of a Zulu pastor's journey to Johannesburg."
      },
      {
        id: 3,
        title: 'Arms and the Man',
        author: 'George Bernard Shaw',
        price: 35000,
        isbn: '9780486264764',
        image: 'https://covers.openlibrary.org/b/isbn/9780486264764-L.jpg',
        description: 'A brilliant comedy that satirizes romantic ideas about war and love.'
      },
      {
        id: 4,
        title: 'A Man of the People',
        author: 'Chinua Achebe',
        price: 35000,
        isbn: '9780385086165',
        image: 'https://covers.openlibrary.org/b/isbn/9780385086165-L.jpg',
        description: 'A satirical novel about political corruption in an unnamed African nation.'
      },
      {
        id: 5,
        title: 'Animal Farm',
        author: 'George Orwell',
        price: 35000,
        isbn: '9780451526342',
        image: 'https://covers.openlibrary.org/b/isbn/9780451526342-L.jpg',
        description: 'A famous allegorical novella reflecting on the events leading up to the Russian Revolution.'
      }
    ];

    const allBooks = [...existingBooks, ...books];
    
    const fileContent = `export const BOOKS = ${JSON.stringify(allBooks, null, 2)};\n`;
    
    if (!fs.existsSync('src/data')) {
      fs.mkdirSync('src/data');
    }
    fs.writeFileSync('src/data/books.ts', fileContent);
    console.log('Saved ' + allBooks.length + ' books to src/data/books.ts');
  });
}).on('error', (e) => {
  console.error(e);
});
