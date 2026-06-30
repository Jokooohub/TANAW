interface PageTitleProps {
  title: string;
  subtitle?: string;
}

function PageTitle({ title, subtitle }: PageTitleProps) {
  return (
    <div className="mb-10">

      <h1 className="text-4xl font-bold tracking-tight text-white lg:text-5xl">
        {title}
      </h1>

      {subtitle && (
        <p className="mt-3 max-w-2xl text-lg text-gray-400">
          {subtitle}
        </p>
      )}

    </div>
  );
}

export default PageTitle;