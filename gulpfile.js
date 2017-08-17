const gulp = require('gulp');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const sass = require('gulp-sass');
const cleanCSS = require('gulp-clean-css');
const babel = require('gulp-babel');
const autoprefixer = require('gulp-autoprefixer');
const browserSync = require('browser-sync').create();

let src = 'source/';
let dest = 'public/';

let files = [src + 'fonts/**/*', src + 'images/**/*', src + 'views/**/*', src + '*'];

gulp.task('serve', ['scripts', 'styles', 'copy'], function () {

    gulp.watch(src + 'scripts/**/*.js', ['scripts']);
    gulp.watch(src + 'styles/**/*.scss', ['styles']);
    gulp.watch(files, ['copy']);

    gulp.watch(dest + "**/*").on('change', browserSync.reload);

    browserSync.init({
        server: {
            baseDir: dest
        }
    });
});

gulp.task('reload', function () {
    browserSync.reload();
});

gulp.task('scripts', function () {
    gulp.src(src + 'scripts/**/*.js')
        .pipe(concat('main.js'))
        .pipe(babel({
            presets: ['es2015']
        }))
        .pipe(uglify())
        .pipe(gulp.dest(dest + 'scripts/'));
});

gulp.task('styles', function () {
    gulp.src(src + 'styles/styles.scss')
        .pipe(sass())
        .pipe(autoprefixer())
        .pipe(cleanCSS({
            compatibility: 'ie8'
        }))
        .pipe(gulp.dest(dest + 'styles/'));
});

gulp.task('copy', function () {
    gulp.src(files, {
            base: src
        })
        .pipe(gulp.dest(dest));
});

gulp.task('default', ['serve']);
gulp.task('build', ['scripts', 'styles', 'copy']);
