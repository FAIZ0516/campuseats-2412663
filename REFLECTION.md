# Week 1 reflection

Answer each question in 1–3 sentences, in your own words.

1. What is the difference between building a UI imperatively (plain DOM code) and declaratively (React)?

In plain DOM code, we need to manually tell the browser what to change and how to change it and in React,we can just describe what we want the UI to look like and React will handle the updates automatically.

2. Why must a component name start with a capital letter?

Because React uses capital letters to recognize a component.

3. What does a fragment <>...</> do, and why not just use a <div>?

A fragment allows us to group multiple elements together without adding an extra HTML element.

4. Name one benefit of splitting the UI into small components.

It makes our code easier to understand and manage.We can also reuse the same component in different parts of our application without writing the same code again.

# Week 6 reflection

1. Explain, step by step, what happens from the moment you click Place order until the new order appears on your Orders page. Name the functions in your own code that run, and say why you never call setOrders yourself.

When I click Place order, handleSubmit in CheckoutForm checks the fields with validate() and, if they pass, calls onPlaceOrder(values), which is handlePlaceOrder in CartPage. handlePlaceOrder calls placeOrders(user, cart, details) from services/orders.js. Inside placeOrders, the cart lines are grouped by vendorId using a Map, and one new order document per vendor is created with doc(collection(db, "orders")). Each order is added to a writeBatch with batch.set(), with status "Received" and createdAt: serverTimestamp(), and batch.commit() saves all of them in one go. Once that finishes, CartPage calls clearCart() and navigate("/orders"). On the Orders page, useMyOrders calls subscribeToMyOrders(user.uid), which runs onSnapshot on a query where studentUid == my uid, so the new order arrives in that callback and the hook updates its own state. I never call setOrders myself because the onSnapshot listener already picks up every change in Firestore, whether it's a new order, a new pickup time, a status change or a cancellation. That way, the page always matches what is actually in the database.

2. Why is orders a top-level collection, and why does each order copy vendorName and each item's name and price instead of storing only IDs?

Orders is a top-level collection because orders get read from more than one side. As a student, I can get all my orders from every vendor with a single query (where studentUid == uid), and later a vendor will be able to get its own orders with where vendorId == id. If orders were stored under each vendor, my orders from two vendors would need two separate reads. Each order copies vendorName and each item's name and price because Firestore doesn't support JOINs, so the Orders page can show everything from one document without fetching the vendor and the menu again. It also keeps the price I actually paid, so if a shop changes its prices later, my old order still shows the original price. The downside is that if a shop renames itself, old orders keep the old name, but that's fine for something that works like a receipt.

3. Your personal feature: which Firestore path and fields hold its data, and which line of your code reads it? Paste that line.

My feature is Favourite items. The data lives in the favourites collection, with one document per student at favourites/{uid}. That document has a single field, itemIds, which is an array of menu item IDs such as "2412663-faiz-01". When I tap the star, addFavourite calls setDoc with { merge: true } and arrayUnion(itemId), so the document gets created the first time and the same ID can never be added twice. Removing a star works the same way, but with arrayRemove. The list is read live using onSnapshot on doc(db, "favourites", uid) in services/favourites.js, so the stars stay the same on every browser and any change made in the console shows up straight away. This is the line that reads it = (snap) => onData(snap.exists() ? (snap.data().itemIds ?? []) : []),

# Week 7 reflection

1. Copy one rule from your firestore.rules (the order or the menu rule) and explain it line by line: who is allowed and which condition stops everyone else.

match /menu/{itemId} {
allow read: if true;
allow write: if isAdmin() || (signedIn() && vendorOwner(vendorId) == request.auth.uid);
}

This rule is inside match /vendors/{vendorId}, so it covers every menu item of every shop. The read line says anyone can read a menu, even a guest because menus are public. The write line covers adding, changing and deleting an item. It allows the admin, or a signed-in user whose uid is the same as the shop's ownerUid, which vendorOwner() gets from the vendor document. A student fails both parts, they are not admin and their uid is not the ownerUid of that shop. A vendor of another shop also fails because vendorOwner(vendorId) gives the owner of this shop, not theirs.

2. For users, vendors, menu and orders: who can read and who can write each one, according to your rules?

A user's profile can be read by that user and the admin. Users can create their own profile only as a student and can change it only without changing the role and only the admin can change roles. Approved shops can be read by everyone and a shop that is not approved can only be read by its owner and the admin. A student can create a shop only with approved false and themself as the owner and the owner can update it but cannot change approved or ownerUid. Menus can be read by everyone and written only by the shop owner or the admin. An order can be read by the student who placed it, the owner of the shop and the admin. The student creates it as Received and can change only the pickup time or delete it while it is still Received and the shop owner can change only its status.

3. Why is hiding the vendor buttons in React not enough to stop a student changing a menu price? What actually stops it?

Hiding a button only changes what the page shows. All the app's code and the Firebase config are in the student's browser, so anyone can press F12 and run updateDoc on a menu item with their own login, without using any button. RoleRoute and the role links only keep the screens tidy. What actually stops it is firestore.rules, which Google checks on the server for every read and write. For a menu item the rule only allows the shop owner or the admin, so the student's request is refused with permission denied before anything changes.

# Week 8 reflection

1. List your tests (at least 3). For each: what it checks, and what bug it would catch.

I have 13 tests in 4 files and they all pass with npm test. validation.test.js checks validateCheckout, a full order gives no errors, empty fields give all three errors, 23:15 is refused and 07:00 and 22:00 are still accepted, so it would catch a wrong opening hour or a check deleted by mistake. MenuItemCard.test.jsx draws the card and checks the name and "RM 7.50", that Add to cart calls onAdd with the item, that a sold-out item has a disabled Sold out button, and that the star calls onToggleFavourite with the item id. That would catch a price shown with the wrong decimals or a sold-out item that can still be ordered. ProtectedRoute.test.jsx replaces useAuth with a fake one, so it runs without Firebase and checks that a guest is sent to the login page while a signed-in user sees the page, which would catch the orders page opening without logging in. features.test.js tests my favourites toggle adding to an empty list, removing an item and toggling twice gives the same list back without changing the original, which would catch a duplicate star or a list changed in place. When I changed 07:00 to 09:00 on purpose, the 07:00 test failed, so I know the tests really check something.

2. Your deployment: the steps you ran, your live URL, and one problem you hit (e.g. 404 on refresh) with its fix.

I installed the Firebase CLI with npm install -g firebase-tools, logged in with firebase login and checked my project with firebase projects:list. Then I ran npm run build and firebase init hosting, with dist as the public directory, single-page app Yes and GitHub No. My live URL is https://campuseats-2412663.web.app and login and ordering work on my phone. One problem was that my project had no firebase.json before, so init hosting only wrote the hosting part and firebase deploy --only firestore:rules had nothing to deploy. I fixed it by adding "firestore": { "rules": "firestore.rules" } to firebase.json and then the rules deployed from my file. The rewrite in firebase.json sends every path to index.html, so opening /orders or /vendor/2412663-faiz-cafe directly loads the page instead of a 404. Now I use npm run deploy, which builds first and then uploads the app and the rules together.

3. One decision from Weeks 5–8 you would make differently now, and why.

In Week 6 my orders did not have a vendorOwnerUid field, because I only added it in Week 7 for the vendor dashboard and the rules. My old Week 6 order still does not have it, so the vendor can never see or update it, and in the Rules Playground reading it showed an error instead of a clean deny. If I did it again, I would plan the order document with every field the vendor and the rules need before saving real data, including who owns the shop. When the shape of a document changes later, the old documents stay in the old shape and the app and the rules have to deal with both. Planning the data first would have saved me from old orders that no longer fit.
