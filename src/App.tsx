import { AnimatePresence, MotionConfig } from "motion/react";
import Footer from "./components/Footer";
import { PageTransition } from "./components/Motion";
import Navbar from "./components/Navbar";
import AboutPage from "./pages/AboutPage";
import { BlogListPage, BlogPostPage } from "./pages/BlogPage";
import ContactPage from "./pages/ContactPage";
import HomePage from "./pages/HomePage";
import { ServiceDetailPage, ServicesOverviewPage } from "./pages/ServicePage";
import { RouterProvider, useRouter } from "./router";

function ActivePage() {
  const { route, routeKey } = useRouter();

  const renderRoute = () => {
    switch (route.page) {
      case "home":
        return <HomePage />;
      case "services-index":
        return <ServicesOverviewPage />;
      case "service":
        return <ServiceDetailPage slug={route.slug} />;
      case "about":
        return <AboutPage />;
      case "blog-index":
        return <BlogListPage />;
      case "blog-post":
        return <BlogPostPage slug={route.slug} />;
      case "contact":
        return <ContactPage />;
    }
  };

  return (
    <AnimatePresence mode="wait">
      <PageTransition key={routeKey}>{renderRoute()}</PageTransition>
    </AnimatePresence>
  );
}

export default function App() {
  return (
    <MotionConfig reducedMotion="user">
      <RouterProvider>
        <div className="flex min-h-screen flex-col bg-[#f7f8f2] text-[#17342b]">
          <Navbar />
          <main className="flex-1">
            <ActivePage />
          </main>
          <Footer />
        </div>
      </RouterProvider>
    </MotionConfig>
  );
}
