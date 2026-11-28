# Windows startup

[`start.bat`](start.bat) runs the Restaurant Finder development server from the `frontend` directory. Install Node.js 22, then double-click the launcher or run it from Command Prompt. It installs the locked dependencies on the first run. Open [localhost:3000](http://localhost:3000) and use Ctrl+C in the console to stop the server.

After dependency changes, run `npm ci` from `frontend` before launching again. The [README](README.md#run-locally) contains the cross-platform setup, test, and build commands.
