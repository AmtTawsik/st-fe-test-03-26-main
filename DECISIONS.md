# Candidate Decisions & Notes

Please use this file to briefly outline your technical choices and the rationale behind them.

## 1. State Management & Architecture
*Why did you structure your state the way you did? Which patterns did you choose for handling the flaky API requests, loading states, and error handling?*

*I used a custom hook (useProducts) to keep the state simple and close to the data source, avoiding extra complexity from external libraries. The state is flat and easy to manage, which helps handle transitions like loading, retrying, and errors smoothly. For the flaky API, I added an automatic retry system with exponential delays (1s, 2s, 4s). While retrying, existing data stays visible so the UI doesn’t feel empty. If all retries fail, an error message and a manual retry option are shown. Loading states are handled with skeletons initially and subtle overlays during retries. Search is debounced to reduce unnecessary API calls.*

## 2. Trade-offs and Omissions
*What did you intentionally leave out given the constraints of a take-home assignment? If you had more time, what would you prioritize next?*

*To keep the scope manageable, I skipped features like persistent cart state, URL-based filters, and automated testing. These are useful but not critical for a demo. If I had more time, I would first add URL-synced filters, then write tests for the data-fetching logic, and explore improvements like infinite scrolling and a product detail view.*

## 3. AI Usage
*How did you utilize AI tools (ChatGPT, Copilot, Cursor, etc.) during this assignment? Provide a brief summary of how they assisted you.*

*I used an AI tool to speed up repetitive parts like component structure, basic logic, and styling suggestions. It helped with initial scaffolding and some UI patterns, but I reviewed and adjusted all key decisions such as state structure, retry logic, and UX behavior to ensure they fit the requirements properly.*

## 4. Edge Cases Identified
*Did you notice any edge cases or bugs that you didn't have time to fix? Please list them here.*

*I considered common edge cases like repeated API failures, empty results, out-of-stock items, and broken images. These are handled with proper UI states such as error messages, placeholders, and disabled actions. I also accounted for long text, fast filter changes (Using Debounce on Price and Search filter), and mobile responsiveness to keep the UI stable and usable.*