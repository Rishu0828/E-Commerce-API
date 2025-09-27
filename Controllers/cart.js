import {Cart} from "../models/Cart.js";

// Add to Cart
export const addToCart = async (req, res) => {
    try {
        const { productId, title, price, quantity } = req.body;
        const userId = req.user;

        let cart = await Cart.findOne({userId });

        if(!cart){
            // Create a new cart for the user
            cart = new Cart({
                userId,
                items: []
            });
        }

        const itemIndex = cart.items.findIndex((item) => item.productId.toString() == productId);   
        
        
        if(itemIndex > -1){
            
            cart.items[itemIndex].quantity += quantity;
            cart.items[itemIndex].price += price * quantity;
        } else {
            cart.items.push({ productId, title, price, quantity });
        }
        await cart.save();
        res.status(200).json({ message: "Product Added to Cart Successfully", cart, success: true
        });

    } catch (error) {
        res.status(500).json( error.message, { message: "Add to Cart Error", success: false });
    }   

}

// Get User Cart
export const getUserCart = async (req, res) => {
    try {
        const userId = req.user;

        let cart = await Cart.findOne({userId});
        if(!cart){
            return res.status(404).json({message: "Cart Not Found for this User", success: false});
        }

        res.status(200).json({ message: "User Cart Fetched Successfully", cart, success: true });


    } catch (error) {
        res.status(500).json( error.message, { message: "Get User Cart Error", success: false });
    }
}

// Remove from Cart
export const removeFromCart = async (req, res) => { 
    try {

        const  productId  = req.params.productId;
        const userId = req.user;

        let cart = await Cart.findOne({userId});
        if(!cart){
            return res.status(404).json({message: "Cart Not Found for this User", success: false});
        }

        cart.items = cart.items.filter((item) => item.productId.toString() !== productId);

        await cart.save();

        res.status(200).json({ message: "Product Removed from Cart Successfully",  success: true });

    } catch (error) {
        res.status(500).json( error.message, { message: "Remove from Cart Error", success: false });
    }
}



// Clear Cart all cart items delted
export const clearCart = async (req, res) => {
try{
    const userId = req.user;
    let cart = await Cart.findOne({userId});
    if(!cart){
        cart = new Cart({items:[]});
    } else {
        cart.items = [];
        await cart.save();
    }

    res.status(200).json({ message: "Cart Cleared Successfully", cart, success: true });

} catch(error){     
    res.status(500).json( error.message, { message: "Clear Cart Error", success: false });
}
}


// Cart Quantity Update 
export const updateCartItemQuantity = async (req, res) => {
    try {
        const { productId, quantity } = req.body;
        const userId = req.user;

        let cart = await Cart.findOne({userId});
        if(!cart){
           cart = new Cart({items:[]});
        }

        const itemIndex = cart.items.findIndex((item) => item.productId.toString() === productId);
        if(itemIndex > -1){
            const item = cart.items[itemIndex];
            if(item.quantity > quantity){
                const pricePerUnit = item.price / item.quantity;
                item.quantity -= quantity;
                item.price -= pricePerUnit * quantity;
            } else {
                cart.items.splice(itemIndex, 1);
            }

        } else {
            return res.status(404).json({message: "Product Not Found in Cart", success: false});
        }

        await cart.save();
        res.status(200).json({ message: "Cart Item Quantity Updated Successfully", cart, success: true });

    }
    catch (error) {
        res.status(500).json( error.message, { message: "Update Cart Item Quantity Error", success: false });
    }
}