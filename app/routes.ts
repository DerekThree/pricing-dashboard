import {
  type RouteConfig,
  index,
  layout,
  route,
} from "@react-router/dev/routes";

export const routeUrls = {
  welcome: "/welcome",
  accountAttributes: "/account-attributes",
  branches: "/branches",
  eligibilityReasons: "/eligibility-reasons",
  fees: "/fees",
  regions: "/regions",
  products: "/products",
  pricingPlans: "/pricing-plans",
  simulator: "/simulator",
} as const;

export default [
  index("routes/LoginPage.tsx"),
  layout("routes/layout/index.tsx", [
    route("welcome", "routes/WelcomePage.tsx"),
    route("account-attributes", "routes/accountAttributes/list.tsx"),
    route("account-attributes/:operation/:id?", "routes/accountAttributes/crud.tsx"),
    route("branches", "routes/branches/list.tsx"),
    route("branches/:operation/:id?", "routes/branches/crud.tsx"),
    route("eligibility-reasons", "routes/eligibilityReasons/list.tsx"),
    route("eligibility-reasons/:operation/:id?", "routes/eligibilityReasons/crud.tsx"),
    route("fees", "routes/fees/list.tsx"),
    route("fees/:operation/:id?", "routes/fees/crud.tsx"),
    route("regions", "routes/regions/list.tsx"),
    route("regions/:operation/:id?", "routes/regions/crud.tsx"),
    route("products", "routes/products/list.tsx"),
    route("products/:operation/:id?", "routes/products/crud.tsx"),
    route("pricing-plans", "routes/pricingPlans/list.tsx"),
    route("pricing-plans/:operation/:id?", "routes/pricingPlans/crud.tsx"),
    route("simulator", "routes/simulator/index.tsx"),
    route("*", "routes/notFound.tsx"),
  ]),
] satisfies RouteConfig;
