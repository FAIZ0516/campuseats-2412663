# AI usage log

Using AI never costs marks; a vague or missing log does.
Add a new section every week, before you tag. Did not use AI? Write "None" under Tool(s).

## Week 1

- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

NONE

## Week 2

- Tool(s):
- What I asked for:
- What I kept, changed or rejected, and why:
- One thing the AI got wrong and how I fixed it:

NONE

## Week 3

- Tool(s): Chatgpt(Codex).
- What I asked for: Help understanding the lab and working through JSON menus, the cart, checkout and my favourites feature.
- What I kept, changed or rejected, and why: I used the suggested React code in the lab as a starting point and customised the vendor data and order confirmation for my app.
- One thing the AI got wrong and how I fixed it: An early App.jsx example still imported the deleted Vendors.js file. I changed it to fetch /api/vendors.json.

## Week 4

- Tool(s): Claude
- What I asked for: Help explain and teach me the Lab 4 : the useLocalStorage, useVendors and useCart hooks, the cart context, the pages and routes and the Week 4 step of my favourites feature with an explanation of each change.
- What I kept, changed or rejected, and why: I read its explanation before do the code for my project and checked the folder structure against the Lab 4 infographic. I follow AI suggestion to kept favourites in a separate FavouritesContext so the cart context only shares what the lab lists. Before tagging I ask AI how to test the code,tested the lab's checks myself: /vendor/zzz, /nothing, refreshing with items in the cart, placing an order and the Back button.
- One thing the AI got wrong and how I fixed it: After placing an order, the page showed "Your cart is empty" for a second before going to the Orders page.It was fixed by wrapping placeOrder() and navigate('/orders') in startTransition.

## Week 5

- Tool(s): Claude
- What I asked for: Help explain Lab 5 and guide me the .env.local setup, AuthProvider and the useAuth hook, the login and register pages with friendly error messages, protected routes, and the Week 5 step of my favourites feature (favourites need an account).
- What I kept, changed or rejected, and why: I created the Firebase project, turned on Email/Password and Google sign-in, and filled in .env.local myself. I followed the lab's code for the auth files, used the AI's explanation to finish the TODOs and then typed the changes into my own project.
- One thing the AI got wrong and how I fixed it: When I typed a wrong password, the login page showed "Something went wrong" instead of "Wrong email or password." This was because the AI's authErrors.js was missing some of the error codes Firebase can send. I added those codes and now a wrong password shows the right message.

## Week 6

- Tool(s): Claude
- What I asked for: Help to understand Lab 6 and to move CampusEats from vendors.json and localStorage to Firestore, including my favourites feature for Week 6.
- What I kept, changed or rejected, and why: I created the Firestore database and seeded my shop. I followed the lab's code and finished the five TODOs.I tested it by changing an order status in the console, changing the pickup time and cancelling an order.
- One thing the AI got wrong and how I fixed it: The favourites error message was first inside MenuList, so on the Favourites page it would show many times. I moved it to the pages so it only shows once.

## Week 7

- Tool(s): Claude
- What I asked for: Help to understand Lab 7 and explain how to add roles, the vendor dashboard, admin approval and security rules to CampusEats and my favourites feature.
- What I kept, changed or rejected, and why: I followed the lab's code and finished TODO 1 to 6. I made myself admin, re-seeded the shops and gave my shop to a second account in the console myself. I published the rules and tested them in the Rules Playground.
- One thing the AI got wrong and how I fixed it: When a new account registered, it sometimes got an empty name in users/{uid}, because the profile was created twice at the same time. It was changed so an empty name can never replace the real one.

## Week 8

- Tool(s): Claude
- What I asked for: Help to understand Lab 8: memo, useCallback, useMemo and React.lazy, setting up Vitest and tests for CampusEats, the Week 8 step of my favourites feature and step-by-step help to deploy to Firebase Hosting.
- What I kept, changed or rejected, and why: I followed the lab's code and finished TODO 1 to 3. My MenuItemCard uses useLocation and a Link, so I kept the change to draw it inside a MemoryRouter in the test. I moved my favourites toggle into features.js and tested it. I deployed the site myself and checked it on my phone.
- One thing the AI got wrong and how I fixed it: The first version only had the lab's three validation tests, and when I changed 07:00 to 09:00 on purpose no test failed, because no test used a time near 7 am. I added a test for 07:00 and 22:00, and now that change makes a test fail.
