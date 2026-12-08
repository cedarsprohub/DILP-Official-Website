/** @type {import('next').NextConfig} */
const nextConfig = {
  /* -----------------------------------------------------------------------
     The site used to be flat HTML files, so every address ended in .html and
     some of those are linked and indexed. Each one now redirects
     permanently to its clean equivalent, so nothing that was shared before
     the rebuild lands on a 404.
     --------------------------------------------------------------------- */
  async redirects() {
    return [
      { source: '/index.html', destination: '/', permanent: true },
      { source: '/get-involved.html', destination: '/get-involved', permanent: true },
      { source: '/articles/index.html', destination: '/articles', permanent: true },
      {
        source: '/articles/:slug([a-z0-9-]+).html',
        destination: '/articles/:slug',
        permanent: true,
      },
      {
        source: '/tracks/:slug([a-z0-9-]+).html',
        destination: '/tracks/:slug',
        permanent: true,
      },
      /* The old static site had no /leadership page, but the nav called the
         articles hub "Leadership" for a while and the folder may be linked. */
      { source: '/leadership', destination: '/articles', permanent: true },
      { source: '/leadership.html', destination: '/articles', permanent: true },
    ];
  },
};

export default nextConfig;
