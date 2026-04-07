@echo off
REM Create directory structure for Clean Architecture project

cd /d C:\Users\USER\Documents\mysolidapp

mkdir src\domain
mkdir src\application
mkdir src\infrastructure\database\models\PostgreSQL
mkdir src\infrastructure\database\models\MongoDB
mkdir src\infrastructure\web\controllers
mkdir src\infrastructure\web\routes
mkdir src\infrastructure\web\middlewares
mkdir src\infrastructure\config
mkdir src\di

echo Directories created successfully!
