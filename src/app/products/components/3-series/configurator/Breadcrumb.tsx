import PageBreadcrumbs from "@/app/Common/PageBreadcrumbs";
import Wide from "@/app/products/components/shared/Wide";

/**
 * Home / Products / <category> / <series>, in the site's shared breadcrumb style
 * (same as the category pages). The page already sends the BreadcrumbList schema.
 */
export default function Breadcrumb({ category, categoryHref, name }: { category: string; categoryHref: string; name: string }) {
  return (
    <Wide sx={{ pt: { xs: 2, md: 2.5 }, "& nav": { mb: 0 } }}>
      <PageBreadcrumbs
        schema={false}
        tone="dark"
        items={[{ label: "Products", href: "/products" }, { label: category, href: categoryHref }, { label: name }]}
      />
    </Wide>
  );
}
