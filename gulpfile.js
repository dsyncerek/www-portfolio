const gulp = require('gulp');
const concat = require('gulp-concat');
const uglify = require('gulp-uglify');
const sass = require('gulp-sass');
const image = require('gulp-image');
const cleanCSS = require('gulp-clean-css');
const babel = require('gulp-babel');
const autoprefixer = require('gulp-autoprefixer');
const connect = require('gulp-connect');

gulp.task('scripts', function () {
    gulp.src('source/scripts/**/*.js')
        .pipe(concat('main.js'))
        .pipe(babel({
            presets: ['es2015']
        }))
        .pipe(uglify())
        .pipe(gulp.dest('public/scripts/'));
});

gulp.task('styles', function () {
    gulp.src('source/styles/**/*.scss')
        .pipe(concat('styles.css'))
        .pipe(sass())
        .pipe(autoprefixer())
        .pipe(cleanCSS({
            compatibility: 'ie8'
        }))
        .pipe(gulp.dest('public/styles/'));
});

gulp.task('images', function () {
    gulp.src('source/images/*')
        .pipe(image())
        .pipe(gulp.dest('public/images/'));
});

gulp.task('others', function () {
    gulp.src('source/*')
        .pipe(gulp.dest('public/'));
});

gulp.task('default', ['scripts', 'styles', 'images', 'others'], function () {
    gulp.watch('source/scripts/**/*.js', ['scripts']);
    gulp.watch('source/styles/**/*.scss', ['styles']);
    gulp.watch('source/images/**/*', ['images']);
    gulp.watch('source/*', ['others']);

    connect.server({
        root: 'public',
        livereload: true,
        port: 3001
    });
});
