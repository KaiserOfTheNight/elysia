// Import Elysia core and `t` for validation
import { Elysia, t } from "elysia";

// Create the app
const app = new Elysia();

/* =====================================================
   1️⃣ GLOBAL MIDDLEWARE (onRequest)
   Runs BEFORE every route, for EVERY request
===================================================== */
app.onRequest(({ method, path }) => {
  console.log(`[${method}] ${path}`);
});

/* =====================================================
   2️⃣ SIMPLE GET ROUTE
===================================================== */
app.get("/", () => {
  return "Hello from Elysia 🦊";
});

/* =====================================================
   3️⃣ ROUTE WITH PARAMS + VALIDATION
   URL: /user/5
===================================================== */
app.get(
  "/user/:id",
  ({ params }) => {
    // id is GUARANTEED to be a number
    return { userId: params.id };
  },
  {
    // Validate route params
    params: t.Object({
      id: t.Number()
    })
  }
);

/* =====================================================
   4️⃣ QUERY PARAMETERS
   URL: /search?q=elysia&page=1
===================================================== */
app.get(
  "/search",
  ({ query }) => {
    return query;
  },
  {
    query: t.Object({
      q: t.String(),
      page: t.Number()
    })
  }
);

/* =====================================================
   5️⃣ POST BODY + VALIDATION
===================================================== */
app.post(
  "/login",
  ({ body }) => {
    // body.email & body.password are safe
    return {
      success: true,
      email: body.email
    };
  },
  {
    body: t.Object({
      email: t.String({ format: "email" }),
      password: t.String({ minLength: 6 })
    })
  }
);

/* =====================================================
   6️⃣ USING `set` (response control)
===================================================== */
app.get("/not-found", ({ set }) => {
  // Change HTTP status code
  set.status = 404;

  return { message: "Not Found" };
});

/* =====================================================
   7️⃣ CUSTOM HEADERS
===================================================== */
app.get("/headers", ({ set }) => {
  set.headers = {
    "X-Powered-By": "Elysia"
  };

  return { ok: true };
});

/* =====================================================
   8️⃣ SIMPLE AUTH EXAMPLE
===================================================== */
app.get("/private", ({ headers, set }) => {
  if (headers.authorization !== "secret") {
    set.status = 401;
    return { error: "Unauthorized" };
  }

  return { message: "Welcome admin" };
});

/* =====================================================
   9️⃣ DECORATE (GLOBAL VALUE)
===================================================== */
app.decorate("version", "1.0.0");

app.get("/version", ({ version }) => {
  return version;
});

/* =====================================================
   🔟 ERROR HANDLING
===================================================== */
app.onError(({ error, set }) => {
  set.status = 500;
  return { error: error.message };
});

/* =====================================================
   🚀 START SERVER
===================================================== */
app.listen(3000);

console.log("🦊 Elysia running at http://localhost:3000");
