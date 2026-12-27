const nextConfig = {
  images: {
    remotePatterns: [
      {
        protocol: 'https',
        hostname: 'images.unsplash.com',
      },
      {
        protocol: 'https',
        hostname:
          'readium-0.756e349210fb669614ad6921698ee72e.r2.cloudflarestorage.com',
      },
      {
        protocol: 'https',
        hostname: 'pub-bc8390c3022149bfa374a0431c8d8bcb.r2.dev',
      },
      {
        protocol: 'https',
        hostname: 'avatars.githubusercontent.com',
      },
      {
        protocol: 'https',
        hostname: 'lh3.googleusercontent.com',
      },
    ],
  },
};

export default nextConfig;
