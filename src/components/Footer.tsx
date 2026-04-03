export default function Footer() {
  return (
    <footer className="px-5 sm:px-8 md:px-12 lg:px-16 xl:px-20 py-8 text-sm bg-(--bg-footer)">
      <div className="grid sm:grid-cols-2 lg:grid-cols-4 gap-8 border-t border-(--border-footer) py-10 sm:py-12">
        <div className="flex flex-col gap-4">
          <h4 className="font-semibold font-gerbil mb-3">Company</h4>
          <a href="#">Home</a>
          <a href="#">Studio</a>
          <a href="#">Service</a>
          <a href="#">Blog</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold font-gerbil mb-3">Terms & Policies</h4>
          <a href="#">Privacy Policy</a>
          <a href="#">Terms & Conditions</a>
          <a href="#">Explore</a>
          <a href="#">Accesibility</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold font-gerbil mb-3">Follow Us</h4>
          <a href="#">Instagram</a>
          <a href="#">LinkedIn</a>
          <a href="#">Youtube</a>
          <a href="#">Twitter</a>
        </div>

        <div className="flex flex-col gap-4">
          <h4 className="font-semibold font-gerbil mb-3">Contact</h4>
          <a href="#" className="whitespace-pre-line md:whitespace-pre">
            {"1498w Fluton ste, STE \n2D Chicgo, IL 63867."}
          </a>
          <a href="#">(123) 456789000</a>
          <a href="#">info@elementum.com</a>
        </div>
      </div>

      <p className="text-center mt-8 sm:mt-10">
        ©2023 Elementum. All rights reserved
      </p>
    </footer>
  );
}
