import os
from pathlib import Path


def main() -> None:
    name = os.environ.get("INPUT_NAME", "World")
    greeting = f"Hello, {name}!"
    print(greeting)

    github_output = os.environ.get("GITHUB_OUTPUT")
    if github_output:
        with Path(github_output).open("a", encoding="utf-8") as fh:
            fh.write(f"greeting={greeting}\n")


if __name__ == "__main__":
    main()