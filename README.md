# Coding Assignment 14 - Portfolio Website

Jashwanth Rami Kopparthi

My portfolio site, built with Create React App and running in a Docker container at http://localhost:5575

## What you need

- Docker (running)
- Git
- Port 5575 free

## How to run it

1. Clone the repo and go into the folder

   ```bash
   git clone https://github.com/jkopparthi/JashwanthPortfolio.git
   cd JashwanthPortfolio
   ```

2. Build the image

   ```bash
   docker build -t kopparthi_jashwanth_coding_assignment14 .
   ```

3. Start the container

   ```bash
   docker run -d --name kopparthi_jashwanth_coding_assignment14 -p 5575:5575 kopparthi_jashwanth_coding_assignment14
   ```

4. Open http://localhost:5575 in your browser

## Stop it

```bash
docker stop kopparthi_jashwanth_coding_assignment14
docker rm kopparthi_jashwanth_coding_assignment14
```

If you get an error that the name or port is already in use, run the two commands above and try step 3 again.

## Notes

- The Dockerfile builds the React app (`npm run build`) in a `kopparthi_jashwanth_final_site` folder, then serves the production build with nginx on port 5575.
- Pages: Home, Work, Skills, Resources, Developer Setup.
- Storybook (`npm run storybook`), ESLint, Prettier, Husky and the GitHub Actions workflow are set up in the repo.
