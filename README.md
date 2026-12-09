# London Property Sales – Angular Front-End

COM661 Full Stack Strategies and Development – Coursework 2
Author: Zunairah Khan

London Property Sales is a web application for exploring 2026 house sale prices across all 33 London boroughs. It lets people search and filter properties, see each property's full sales history, read and write reviews, and compare average prices across the city. Administrators can also add, edit and delete properties and their sales.

The front-end is built with Angular and uses the London Property Sales API (Flask and MongoDB) developed for Coursework 1.

---

## Part 1: User guide

### Browsing and searching
1. Open the **Home** page and choose a borough and property type, then click **Search**, or click one of the **Browse by property type** pictures.
2. On the **Properties** page, narrow the results by borough, postcode, property type, tenure, bedrooms, minimum and maximum price, and choose a sort order.
3. Use **Previous** and **Next** to move between pages, and choose 9, 18 or 36 properties per page.
4. The search is kept in the address bar, so the browser's Back button, refreshing the page or sharing the link all keep the same search and page.
5. Click **View details** to open a property and see its details, features, sales history and reviews.

### Your account
- **Register** with a username (3 to 30 letters, numbers or underscores), an email address and a password of at least 8 characters.
- **Log in** to write reviews and see **Analytics**. For security, you are logged out automatically when your session expires.
- **Log out** from the button in the navigation bar.

### Reviews
- When logged in, write one review per property with a rating from 1 to 5 and a comment.
- Edit or delete your own reviews. Administrators can manage all reviews.

### Market analytics (logged-in users)
- Compare the average sale price by borough and property type, and follow the monthly price trend. Filter both by borough and property type.

### Administrator tools
- **Add property** from the navigation bar.
- On a property page, **Edit property**, **Delete property**, and add, edit or delete its **sales**.
- Every delete asks for confirmation first, so nothing is removed by accident.

### Accessibility
- A **Skip to main content** link appears on the first press of the Tab key.
- Every field has a label, keyboard focus is always visible, and search results and loading messages are announced to screen readers.
- Animations are turned off if your device is set to reduce motion.

---

## Part 2: Developer guide

### Technology

| Area | Technology |
| --- | --- |
| Framework | Angular 19 (standalone components, `@if` / `@for` control flow) |
| Styling | Bootstrap 5, Bootstrap Icons, Google Fonts (Inter, Playfair Display) |
| HTTP | Angular `HttpClient` with Observables and a functional HTTP interceptor |
| Testing | Jasmine and Karma (40 unit tests) |
| Documentation | Compodoc |

### Prerequisites
1. Node.js and npm
2. Angular CLI 19: `npm install -g @angular/cli@19`
3. The London Property Sales API running at `http://127.0.0.1:5001`, with MongoDB running

### Getting started
```bash
npm install
ng serve
```
Then open `http://localhost:4200`. The API address is set in `src/app/shared/constants.ts` (`API_URL`).

### Commands

| Command | Purpose |
| --- | --- |
| `ng serve` | Run the app at `http://localhost:4200` |
| `ng test --watch=false --code-coverage` | Run all unit tests once and create a coverage report in `coverage/` |
| `npm run compodoc` | Generate this documentation in `documentation/` |
| `ng build` | Build the app for production into `dist/` |

### Project structure

```
src/app/
  components/
    home/                 Home page with quick search and browse by type
    properties/           Search, filters, sorting and pagination
    property-detail/      Details, sales history and reviews (with admin tools)
    property-form/        Add and edit a property (admin)
    analytics/            Average price and monthly trend
    login/  register/     User accounts
    navbar/  footer/      Site navigation and footer
    confirm-dialog/       Accessible confirmation dialog
  services/
    web.service.ts        All calls to the API (properties, sales, reviews, analytics)
    auth.service.ts       Login, register, logout and the stored session
    confirm.service.ts    Opens the confirm dialog and returns the user's answer
  interceptors/
    auth.interceptor.ts   Adds the token header and handles expired sessions
  guards/
    auth.guard.ts         authGuard (logged-in users) and adminGuard (admins only)
  pipes/
    property-icon.pipe.ts   Chooses an icon for each property type
    property-image.pipe.ts  Chooses an illustrative photo for each property type
  shared/
    constants.ts          API address, boroughs, property types, tenures and sort options
public/images/            Illustrative photos
```

### Routes

| Path | Page | Access |
| --- | --- | --- |
| `/` | Home | Everyone |
| `/properties` | Search and results | Everyone |
| `/properties/:id` | Property detail | Everyone |
| `/properties/new` | Add property | Admin (`adminGuard`) |
| `/properties/:id/edit` | Edit property | Admin (`adminGuard`) |
| `/analytics` | Market analytics | Logged in (`authGuard`) |
| `/login`, `/register` | Accounts | Everyone |

### How it talks to the API
- **WebService** sends every request and returns Observables that components subscribe to. GET requests send filters and pagination (`pn`, `ps`) as **query-string parameters**; POST and PUT requests send **form data** in the body.
- **AuthService** logs in with a **Basic Auth header**, then stores the returned token, username and role in `localStorage`.
- **authInterceptor** adds the token to every request as the **`x-access-token` header**. If the API answers **401**, it clears the session and sends the user to the login page.
- **authGuard** and **adminGuard** stop users opening pages they are not allowed to see.

### Data
Contains HM Land Registry data © Crown copyright and database right 2021. This data is licensed under the Open Government Licence v3.0. Bedrooms, bathrooms, floor area and features are generated sample data. Property photos are illustrative, from Unsplash.

