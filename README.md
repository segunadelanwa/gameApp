# React + Vite

This template provides a minimal setup to get React working in Vite with HMR and some ESLint rules.

Currently, two official plugins are available:

- [@vitejs/plugin-react](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react) uses [Oxc](https://oxc.rs)
- [@vitejs/plugin-react-swc](https://github.com/vitejs/vite-plugin-react/blob/main/packages/plugin-react-swc) uses [SWC](https://swc.rs/)

## React Compiler

The React Compiler is not enabled on this template because of its impact on dev & build performances. To add it, see [this documentation](https://react.dev/learn/react-compiler/installation).

## Expanding the ESLint configuration

If you are developing a production application, we recommend using TypeScript with type-aware lint rules enabled. Check out the [TS template](https://github.com/vitejs/vite/tree/main/packages/create-vite/template-react-ts) for information on how to integrate TypeScript and [`typescript-eslint`](https://typescript-eslint.io) in your project.

++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++++
              GIT PROCESS  STAGE 1
=================================================================
git init
git remote add origin "https://github.com/segunadelanwa/fruitmatchgame.git"
git remote -v
git pull origin master

               STAGE 2 MODIFICATION
///////////////////////////////////////
git add file1.txt 
git add --all
git cat files.txt {This will edit the file}
git rm file1.txt
git commit -m "Appl stable version without user authentication"
git commit -a -m "Appl stable version without user authentication"

git config --global user.email "seunadelanwa58@gmail.com"
git config --global user.name "Adelanwa Seun"

               STAGE 3 MODIFICATION
///////////////////////////////////////
git log
               STAGE 4 PARALLEL DEVELOPMENT - BRANCHES
///////////////////////////////////////
Local branches - Remote-tracking branches
--Create branch --
git branch firstgamebranch
--Move to the newly created branch --
git checkout firstgamebranch
git commit -m "making changes in firstgamebranch"
--Move back to master branch --
git checkout master
               STAGE 5 PARALLEL DEVELOPMENT - MERGING(Branches)
///////////////////////////////////////
It is a way to combine the work of different branches together
Allows to branch off develop a new feature & combine it back in
Rules to merge branches you must make sure you are in the master  or main source branch to type the merge code
__git merge firstgamebranch___
_________________________________________________________________
               STAGE 5 PARALLEL DEVELOPMENT - REBASING(Branches)
///////////////////////////////////////
This is also a way of combining the work between different branches
it does a the same task as merging but in different way
the better approach is better history
___git rebase master___
_____________________________________________________________
{{{{{{{{{  CREATE SSH KEY   }}}}}}}}}}}}}}}}
ssh-keygen (Press enter for no paraphrase)
cat /c/Users/HP/.ssh/id_ed25519.pub
add the generated key on GitHub settings ssh section
ssh -T git@github.com

__________________________________________________________
{{{{{{{{{  ONLINE PUSH TO REPOSITORY}}}}}}}}}}}}}}}}}}}
git checkout firstgamebranch
git push origin firstgamebranch (When done)
git checkout master
git push origin master
git push --set-upstream origin master


_____________________________________________________________
{{{{{{{{{  REVERSE TO STABLE COMMIT   }}}}}}}}}}}}}}}}
git log
$ git checkout 9b8db8
$ git checkout -b stable-version ( Save this stable version as a branch)
git checkout master
git reset --hard 9b8db80 (Make the master become a stable version again)
git log












