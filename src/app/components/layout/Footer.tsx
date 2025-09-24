// src/components/layout/Footer.tsx
const Footer = () => {
  return (
    <footer className="bg-footer-background border-t border-border-default mt-auto">
      <div className="container mx-auto py-6 px-4 sm:px-6 lg:px-8">
        <p className="text-center text-sm text-footer-text-foreground">
          &copy; {new Date().getFullYear()} Xpense Tracker. All rights reserved.
        </p>
      </div>
    </footer>
  );
};

export default Footer;
