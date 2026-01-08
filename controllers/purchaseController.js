const purchaseModel = require("../models/purchaseModel")
const stripe = require("stripe")(process.env.stripeKey)

exports.buyBook = async (req, res) => {
    try {

        let { bookId, bookName, bookDesc, sellerMail, bookImage, bookPrice, bookDiscountPrice } = req.body
        let buyerMail = req.userMail



        let actualAmount = bookDiscountPrice


        const line_items = [
            {
                price_data: {
                    currency: "INR",
                    product_data: {
                        name: bookName,
                        description: bookDesc,
                        ...(bookImage && { images: [bookImage] }),
                        metadata: {
                            title: bookName,
                            sellerMail: sellerMail,
                            buyerMail: buyerMail,
                            price: bookPrice,
                            discountPrice: bookDiscountPrice,
                        }
                    },
                    //1 dollar = 100 paisa
                    unit_amount: Math.round(actualAmount * 100),
                },
                quantity: 1,
            },
        ];

        const session = await stripe.checkout.sessions.create({
            payment_method_types: ["card"],
            line_items,
            mode: "payment",
            success_url: "http://localhost:5173/payment-success",
            cancel_url: "http://localhost:5173/payment-failure",
        })

        //pdate mongodb


        let newPurchase = new purchaseModel({
            bookId,
            bookName,
            bookDesc,
            sellerMail,
            buyerMail,
            bookImage,
            bookPrice,
            bookDiscountPrice
        })
        await newPurchase.save()
        res.status(200).json({ "session": session })


    } catch (error) {
        console.log(error)
        res.status(500).json({ message: error.message || "Something went wrong in the server" })

    }
}

exports.getSoldBookByUser = async (req, res) => {
    try {
        let email = req.userMail
        let soldBooks = await purchaseModel.find({ sellerMail: email })
        res.status(200).json(soldBooks)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: " something whent wrong in the server" })
    }
}

exports.getPurchasedBooks = async (req, res) => {
    try {
        let email = req.userMail
        let purchasedBooks = await purchaseModel.find({ buyerMail: email })
        res.status(200).json(purchasedBooks)
    } catch (error) {
        console.log(error)
        res.status(500).json({ message: "Something went wrong in the server" })
    }
}

