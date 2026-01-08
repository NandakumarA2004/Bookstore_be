const bookModel = require("../models/bookModel");

exports.addbookController = async (req, res) => {
  try {
    let {
      title,
      author,
      price,
      abstract,
      numberofPage,
      imageUrl,
      publisher,
      language,
      isbn,
      category,
      discountPrice
    } = req.body;

    // Get user email from token (middleware)
    let userMail = req.userMail;
    console.log("User Mail:", userMail);

    console.log(title, author, price, abstract, numberofPage, imageUrl, publisher, language, isbn, category, discountPrice);

    console.log(req.files);

    let uploadImage = req.files.map((eachfile) => eachfile.filename);
    console.log(uploadImage);

    let existingBook = await bookModel.findOne({ title: title });

    if (existingBook) {
      return res.status(409).json({ message: "Book with same title already exists" });
    }

    let newBook = new bookModel({
      title,
      author,
      price,
      abstract,
      numberofPage,
      imageUrl,
      publisher,
      language,
      isbn,
      category,
      discountPrice,
      userMail,
      uploadImage
    });

    await newBook.save();

    res.status(201).json({ message: "Successfully added to DB", newBook });

  } catch (error) {
    console.log(error);
    res.status(500).json({ message: "Error occurred in server" });
  }
};
//fn to get all books in the book page
exports.getallBooks = async (req, res) => {
  const searchKey = req.query.search
  console.log(searchKey)

  const query = {
    title: { $regex: searchKey, $options: "i" }
  }

  try {
    let allBooks = await bookModel.find(query)
    res.status(200).json({ message: "book list is here", allBooks })

  } catch (error) {
    res.status(500).json({ message: "error occured in server" })

  }
}


// fn to get limited books
exports.getlimitedBook = async (req, res) => {
  try {
    let limitedBooks = await bookModel.find().limit(6)
    res.status(200).json({ message: "lists of book added books", limitedBooks })
  } catch (error) {
    res.status(500).json({ message: "error in server" })
  }
}

// using params to get the detail of a single book to view the details


exports.getsingleBook = async (req, res) => {
  try {
    let { id } = req.params
    let singleBook = await bookModel.findById(id)
    res.status(200).json(singleBook)
  } catch (error) {

    console.log(error)
    res.status(500).json({ message: "error  occured in the server" })

  }
}