<?php

use App\Http\Controllers\ProfileController;
use App\Http\Controllers\PrincipalPageController  ;
use App\Http\Controllers\LoginController  ;
use App\Http\Controllers\RegisterController  ;
use App\Http\Controllers\AuthController  ;
use App\Http\Controllers\DashboardController  ;
use App\Http\Controllers\ProductController  ;
use App\Http\Controllers\HeaderController  ;
use Illuminate\Foundation\Application;
use Illuminate\Support\Facades\Route;
use Inertia\Inertia;

Route::get('/', [PrincipalPageController::class,'index'])->name('PrincipalPage');
Route::get('/register',[RegisterController::class,'index'])->name('User/Register');
Route::post('/api/register',[RegisterController::class,'sendForm'])->name('sendForm');
Route::get('/login',[LoginController::class,'index'])->name('User/Login');
Route::post('/api/login',[LoginController::class,'authenticator']);

//Auth
Route::get('/check-auth',[AuthController::class,'authChecker']);
Route::get('/logout',[AuthController::class,'logout']);

Route::get('/profile',[ProfileController::class,'profileIndex'])->name('User/Perfil');

Route::post('/profile/edit',[ProfileController::class,'profileEdit']);
//Dashboard

Route::get('/dashboard',[DashboardController::class,'index'])->name('Dashboard/Principal');
Route::post('/games',[DashboardController::class,'gamesPost']);
Route::post('/games/{id}',[DashboardController::class,'gamesDrop']);
Route::delete('/games/deleteAll',[DashboardController::class,'gamesDropAll']);
//Edit
Route::get('/games/{id}', [DashboardController::class, 'gamesEdit'])->name('Dashboard/Sections/EditGames');
Route::put('/games/{game}', [DashboardController::class, 'update']);
Route::post('/mangas',[DashboardController::class,'mangaPost']);
Route::post('/mangas/{id}',[DashboardController::class,'mangasDrop']);
Route::get('/mangas/{id}',[DashboardController::class,'mangasEdit'])->name('Dashboard/Sections/EditMangas');

Route::get('/products', [ProductController::class, 'index'])->name('Products');

Route::post('/cart',[ProductController::class,'cartProcess']);
Route::post('/cart/delete/{id}', [ProductController::class, 'cartDelete']);

Route::get('/header',[HeaderController::class,'index']);
