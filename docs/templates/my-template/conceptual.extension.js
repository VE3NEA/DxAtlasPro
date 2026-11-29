// the DX Atlas Mobile pages under mobile_guide/ get their own top menu, mobile_guide/nav/toc.yml, in place of the
// site's root toc.yml, so that no page of one product links to the other
exports.preTransform = function (model) {
  if (model._path && model._path.indexOf('mobile_guide/') === 0) model._navRel = 'nav/toc.html';
  return model;
}

exports.postTransform = function (model) {
  return model;
}
