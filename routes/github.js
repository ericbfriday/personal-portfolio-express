'use strict';

var https = require('https');
var express = require('express');

var router = express.Router();
var username = process.env.USER_NAME;
var oauthToken = process.env.GIT_TOKEN;
require('dotenv').config();

var userOptions = {
  host: 'api.github.com',
  path: '/users/' + username,
  headers: {
    'User-Agent': 'request',
    'Authorization': 'token ' + oauthToken
  }
};

var repoOptions = {
  host: 'api.github.com',
  path: '/users/' + username + '/repos',
  headers: {
    'User-Agent': 'request',
    'Authorization': 'token ' + oauthToken
  }
};

function request(options, callback) {
  https.get(options, function (response) {
    var body = '';
    response.setEncoding('utf8');
    response.on('data', function (chunk) {
      body += chunk;
    });
    response.on('end', function () {
      callback(null, response, body);
    });
    response.on('error', callback);
  }).on('error', callback);
}

router.get('/user', function (req, res) {
  console.log('inside /user');
  request(userOptions, function (error, response, body) {
    if (response && response.statusCode === 200) {
      res.send(body);
    } else {
      console.log(res);
      res.sendStatus(500);
    }
  });
});

router.get('/repos', function (req, res) {
  console.log('inside /repos');
  request(repoOptions, function (error, response, body) {
    if (response && response.statusCode === 200) {
      res.send(body);
    } else {
      console.log(res);
      res.sendStatus(500);
    }
  });
});

module.exports = router;
