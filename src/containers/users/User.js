import React, { useEffect } from 'react';
import { Link } from 'react-router-dom';
import { connect } from 'react-redux';
import PropTypes from 'prop-types';
import Repos from '../repos/Repos';
import ErrorMessage from '../../components/layout/ErrorMessage';
import Spinner from '../../components/layout/Spinner';
import { clearError, getUser, getUserRepos } from '../../redux/actions/index';

const User = ({
  user, loading, error, repos, getUser, getUserRepos, clearError, match,
}) => {
  useEffect(() => {
    getUser(match.params.login);
    getUserRepos(match.params.login);

    return () => {
      clearError();
    };
  }, []);

  const {
    name,
    company,
    avatar_url: avatarUrl,
    location,
    bio,
    blog,
    login,
    html_url: htmlUrl,
    followers,
    following,
    public_repos: publicRepos,
    public_gists: publicGists,
    hireable,
  } = user;

  if (loading) return <Spinner />;

  if (error) {
    return (
      <>
        <Link to="/" className="btn btn-light">
          Back to Search
        </Link>
        <ErrorMessage message={error} />
      </>
    );
  }

  return (
    <>
      <Link to="/" className="btn btn-light">
        Back to Search
      </Link>
      Hireable:
      {hireable ? (
        <i className="fas fa-check text-success" />
      ) : (
        <i className="fas fa-times-circle text-danger" />
      )}
      <div className="card grid-2">
        <div className="all-center">
          <img
            src={avatarUrl}
            className="round-img"
            alt=""
            style={{ width: '150px' }}
          />
          <h1>{name || login}</h1>
          <p>
            Location:
            {location}
          </p>
        </div>
        <div>
          {bio && (
            <>
              <h3>Bio</h3>
              <p>{bio}</p>
            </>
          )}
          <a href={htmlUrl} className="btn btn-dark my-1">
            Visit Github Profile
          </a>
          <ul>
            <li>
              {login && (
                <>
                  <strong>Username: </strong>
                  {login}
                </>
              )}
            </li>
            <li>
              {company && (
                <>
                  <strong>Company: </strong>
                  {company}
                </>
              )}
            </li>
            <li>
              {blog && (
                <>
                  <strong>Website: </strong>
                  {blog}
                </>
              )}
            </li>
          </ul>
        </div>
      </div>
      <div className="card text-center">
        <div className="badge badge-primary">
          Followers:
          {followers}
        </div>
        <div className="badge badge-success">
          Following:
          {following}
        </div>
        <div className="badge badge-light">
          Public Repos:
          {publicRepos}
        </div>
        <div className="badge badge-dark">
          Public Gists:
          {publicGists}
        </div>
      </div>
      <Repos repos={repos} />
    </>
  );
};

User.defaultProps = {
  loading: false,
  error: '',
  match: {},
  repos: [],
  getUser: PropTypes.func,
  getUserRepos: PropTypes.func,
  clearError: PropTypes.func,
};

User.propTypes = {
  user: PropTypes.objectOf(Array).isRequired,
  loading: PropTypes.bool,
  error: PropTypes.string,
  match: PropTypes.objectOf(Object),
  repos: PropTypes.arrayOf(Array),
  getUser: PropTypes.func,
  getUserRepos: PropTypes.func,
  clearError: PropTypes.func,
};
const mapStateToProps = (state) => ({
  user: state.github.user,
  loading: state.github.loading,
  error: state.github.error,
});

export default connect(mapStateToProps, { getUser, getUserRepos, clearError })(User);
